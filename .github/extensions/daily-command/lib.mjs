// Pure logic: prioritisation, markdown and agent prompts.

export const SESSION_STATUSES = ["requested", "working", "plan_ready", "needs_input", "idle", "done", "failed"];
export const NEEDS_YOU = ["needs_input", "plan_ready"];

function checkState(rollup = []) {
    if (!rollup.length) return "none";
    const results = rollup.map((c) => c.conclusion || c.state || c.status);
    if (results.some((r) => ["FAILURE", "ERROR", "TIMED_OUT", "CANCELLED", "ACTION_REQUIRED"].includes(r))) return "failing";
    if (results.every((r) => ["SUCCESS", "NEUTRAL", "SKIPPED"].includes(r))) return "passing";
    return "pending";
}

const PRIORITY_LABEL = /^priority:(p[0-3])$/i;

/** Orders open PRs and issues by priority label. Unset sorts with P2. */
export function rankItems({ issues, prs }) {
    const describe = (kind, item) => {
        const key = `${kind}-${item.number}`;
        const all = item.labels ?? [];
        const priority = all.map((l) => PRIORITY_LABEL.exec(l.name)?.[1].toUpperCase()).filter(Boolean).sort()[0] ?? null;
        const labels = all.filter((l) => !PRIORITY_LABEL.test(l.name)).map(({ name, color }) => ({ name, color }));
        return { key, kind, number: item.number, title: item.title, url: item.url, labels, priority };
    };
    const order = (item) => Number((item.priority ?? "P2")[1]);
    const byPriority = (a, b) => order(a) - order(b) || a.number - b.number;

    const rankedPrs = prs.map((pr) => ({
        ...describe("pr", pr),
        checks: checkState(pr.statusCheckRollup),
        closes: (pr.closingIssuesReferences ?? []).map((i) => i.number),
    }));

    const rankedIssues = issues.map((issue) => {
        const pr = rankedPrs.find((p) => p.closes.includes(issue.number));
        return {
            ...describe("issue", issue),
            assignees: (issue.assignees ?? []).map((a) => a.login),
            openPr: pr?.number ?? null,
            openPrUrl: pr?.url ?? null,
        };
    });

    return { prs: rankedPrs.sort(byPriority), issues: rankedIssues.sort(byPriority) };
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

/** Keeps saved filters to the expected shape and size. */
export function cleanFilters({ labels, priorities, query } = {}) {
    const strings = (list) => (Array.isArray(list) ? list.filter((v) => typeof v === "string").slice(0, 100) : []);
    return { labels: strings(labels), priorities: strings(priorities), query: typeof query === "string" ? query.slice(0, 200) : "" };
}

const md = (text) => String(text).replace(/\s+/g, " ").replace(/[\\`*_[\]<>#|]/g, "\\$&");
export const statusLabel = (status) => status.replace("_", " ");
const assigneeText = (logins) => (logins.length ? `Assigned to ${logins.join(", ")}` : "Unassigned");

export function toMarkdown(brief) {
    const out = [`# Daily brief: ${brief.dateLabel}`];
    out.push("", "## Issues", "");
    if (!brief.issues.length) out.push("Nothing open.");
    brief.issues.forEach((i, index) => {
        const why = i.openPr ? ` (PR #${i.openPr} already open)` : "";
        const labels = i.labels.length ? ` · labels: ${i.labels.map((l) => md(l.name)).join(", ")}` : "";
        const who = i.assignees ? ` · ${md(assigneeText(i.assignees))}` : "";
        out.push(`${index + 1}. **${i.priority ?? "Unset"}** [#${i.number}](${i.url}) ${md(i.title)}${why}${labels}${who}`);
    });
    out.push("", "## Agent sessions", "");
    if (!brief.sessions.length) out.push("None launched yet.");
    for (const s of brief.sessions) {
        const pr = s.pr && s.kind === "issue" ? ` · [PR #${s.pr.number}](${s.pr.url}), checks ${s.pr.checks}` : "";
        out.push(`- ${s.kind === "pr" ? "PR" : "Issue"} #${s.number} ${md(s.title)}: **${statusLabel(s.status)}**${pr}${s.note ? ` · ${md(s.note)}` : ""}`);
    }
    return `${out.join("\n")}\n`;
}

// Prompts carry only numbers, the repo name and validated IDs: never issue titles or other untrusted text.
// Without a kickoff, the app sends its own planning prompt for the attached issue.
export function launchPrompt({ number, repo, instanceId }) {
    return [
        `[Daily command canvas] I clicked New session for issue #${number} in ${repo}.`,
        `1. Call open_issue_session with repo_full_name "${repo}", issue_number ${number} and notify_on_idle "always". Omit kickoff so the app uses its default planning prompt.`,
        `2. Record it with invoke_canvas_action: instanceId "${instanceId}", actionName "update_session", input {"key": "issue-${number}", "status": "working", "sessionId": "<id>", "sessionName": "<name>"}. If it fails, send status "failed" with a short note.`,
        `3. Call navigate_to with that session ID.`,
        `4. Each time you're told that session went idle, hit an error or needs input, call update_session again with its current status. Reopen the daily-command canvas first if it's closed.`,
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
