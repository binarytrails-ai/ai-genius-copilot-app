// Pure logic: prioritisation, markdown and agent prompts.

export const SESSION_STATUSES = ["requested", "working", "plan_ready", "needs_input", "idle", "done", "failed"];
export const NEEDS_YOU = ["needs_input", "plan_ready"];
export const MODES = ["plan", "interactive", "autopilot"];

function checkState(rollup = []) {
    if (!rollup.length) return "none";
    const results = rollup.map((c) => c.conclusion || c.state || c.status);
    if (results.some((r) => ["FAILURE", "ERROR", "TIMED_OUT", "CANCELLED", "ACTION_REQUIRED"].includes(r))) return "failing";
    if (results.every((r) => ["SUCCESS", "NEUTRAL", "SKIPPED"].includes(r))) return "passing";
    return "pending";
}

/** Scores open PRs and issues. Every point added or removed has a visible reason. */
export function rankItems({ issues, prs, viewer }, pins) {
    const rank = (kind, item, base, rules) => {
        const key = `${kind}-${item.number}`;
        let score = base;
        const reasons = [];
        const add = (points, reason) => {
            score += points;
            reasons.push(reason);
        };
        rules(add);
        const pinned = pins.includes(key);
        if (pinned) add(100, "pinned");
        const level = score >= 50 ? "Now" : score >= 10 ? "Next" : "Later";
        const labels = (item.labels ?? []).map(({ name, color }) => ({ name, color }));
        return { key, kind, number: item.number, title: item.title, url: item.url, labels, score, level, reasons, pinned };
    };
    const mine = (people = []) => people.some((p) => p.login === viewer);
    const byScore = (a, b) => b.score - a.score || a.number - b.number;

    const rankedPrs = prs.map((pr) => {
        const checks = checkState(pr.statusCheckRollup);
        const ranked = rank("pr", pr, 20, (add) => {
            if (mine(pr.reviewRequests)) add(40, "waiting on your review");
            if (checks === "failing") add(35, "checks failing");
            if (pr.reviewDecision === "CHANGES_REQUESTED") add(30, "changes requested");
            if (pr.mergeable === "CONFLICTING") add(30, "merge conflicts");
            if (!pr.isDraft && pr.reviewDecision === "APPROVED" && checks === "passing" && pr.mergeable !== "CONFLICTING") {
                add(45, "ready to merge");
            }
            if (pr.author?.login === viewer) add(10, "yours");
            if (pr.isDraft) add(-10, "draft");
        });
        return { ...ranked, checks, closes: (pr.closingIssuesReferences ?? []).map((i) => i.number) };
    });

    const rankedIssues = issues.map((issue) => {
        const labels = issue.labels.map((l) => l.name.toLowerCase());
        const has = (pattern) => labels.some((l) => pattern.test(l));
        const ranked = rank("issue", issue, 10, (add) => {
            if (has(/\b(p0|critical|urgent)\b/)) add(50, "urgent label");
            else if (has(/\b(p1|high)\b/)) add(30, "high priority label");
            else if (has(/\b(p3|low)\b/)) add(-10, "low priority label");
            if (has(/\bbug\b/)) add(25, "bug");
            if (mine(issue.assignees)) add(20, "assigned to you");
            if (has(/question|blocked|needs.decision/) || /needs decision/i.test(issue.title)) add(-20, "needs a decision");
            const pr = rankedPrs.find((p) => p.closes.includes(issue.number));
            if (pr) add(-25, `PR #${pr.number} already open`);
        });
        return { ...ranked, assignees: (issue.assignees ?? []).map((a) => a.login) };
    });

    return { prs: rankedPrs.sort(byScore), issues: rankedIssues.sort(byScore) };
}

/** Joins launch records to items, and to any PR that closes a launched issue. */
export function describeSessions(launches, ranked) {
    const all = [...ranked.prs, ...ranked.issues];
    return Object.entries(launches)
        .map(([key, launch]) => {
            const [kind, number] = key.split("-");
            const item = all.find((i) => i.key === key);
            const pr = kind === "pr" ? item : ranked.prs.find((p) => p.closes.includes(Number(number)));
            return {
                key,
                kind,
                number: Number(number),
                title: item?.title ?? "(no longer open)",
                ...launch,
                needsYou: NEEDS_YOU.includes(launch.status),
                pr: pr ? { number: pr.number, url: pr.url, checks: pr.checks } : null,
            };
        })
        .sort((a, b) => b.needsYou - a.needsYou || b.requestedAt.localeCompare(a.requestedAt));
}

const md = (text) => String(text).replace(/\s+/g, " ").replace(/[\\`*_[\]<>#|]/g, "\\$&");
export const statusLabel = (status) => status.replace("_", " ");
const assigneeText = (logins) => (logins.length ? `Assigned to ${logins.join(", ")}` : "Unassigned");

export function toMarkdown(brief) {
    const out = [`# Daily brief: ${brief.dateLabel}`];
    for (const [heading, items] of [["Pull requests", brief.prs], ["Issues", brief.issues]]) {
        out.push("", `## ${heading}`, "");
        if (!items.length) out.push("Nothing open.");
        items.forEach((i, index) => {
            const why = i.reasons.length ? ` (${i.reasons.join(", ")})` : "";
            const labels = i.labels.length ? ` · labels: ${i.labels.map((l) => md(l.name)).join(", ")}` : "";
            const who = i.assignees ? ` · ${md(assigneeText(i.assignees))}` : "";
            out.push(`${index + 1}. **${i.level}** [#${i.number}](${i.url}) ${md(i.title)}${why}${labels}${who}`);
        });
    }
    out.push("", "## Agent sessions", "");
    if (!brief.sessions.length) out.push("None launched yet.");
    for (const s of brief.sessions) {
        const pr = s.pr && s.kind === "issue" ? ` · [PR #${s.pr.number}](${s.pr.url}), checks ${s.pr.checks}` : "";
        out.push(`- ${s.kind === "pr" ? "PR" : "Issue"} #${s.number} ${md(s.title)}: **${statusLabel(s.status)}**${pr}${s.note ? ` · ${md(s.note)}` : ""}`);
    }
    return `${out.join("\n")}\n`;
}

// Prompts carry only numbers, the repo name and validated IDs: never issue titles or other untrusted text.
export function launchPrompt({ kind, number, repo, mode, instanceId }) {
    const tool = kind === "pr" ? "open_pr_session" : "open_issue_session";
    const arg = kind === "pr" ? "pr_number" : "issue_number";
    const task =
        kind === "pr"
            ? `Review pull request #${number}. Run the relevant tests and report problems. Do not push or merge.`
            : `Work on issue #${number}. Read the issue first and follow the repository's instructions.`;
    return [
        `[Daily command canvas] I clicked Launch for ${kind === "pr" ? "pull request" : "issue"} #${number} in ${repo}.`,
        `1. Call ${tool} with repo_full_name "${repo}", ${arg} ${number}, notify_on_idle "always" and kickoff {"mode": "${mode}", "prompt": "${task}"}.`,
        `2. Record it with invoke_canvas_action: instanceId "${instanceId}", actionName "update_session", input {"key": "${kind}-${number}", "status": "working", "sessionId": "<id>", "sessionName": "<name>"}. If the launch fails, send status "failed" with a short note.`,
        `3. Each time you're told that session went idle, hit an error or needs input, call update_session again with its current status. Reopen the daily-command canvas first if it's closed.`,
    ].join("\n");
}

export function statusPrompt({ sessions, instanceId }) {
    return [
        "[Daily command canvas] Refresh the status of the agent sessions I launched.",
        `Call get_sessions_status, then for each entry call invoke_canvas_action (instanceId "${instanceId}", actionName "update_session"):`,
        ...sessions.map((s) => `- key "${s.key}", sessionId "${s.sessionId}"`),
        "Map busy to working, a pending plan to plan_ready, a pending question to needs_input, idle to idle, an error to failed. Use get_session for any that are missing, and done if it finished or was archived.",
    ].join("\n");
}
