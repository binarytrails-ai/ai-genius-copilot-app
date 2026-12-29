// Run with: node --test .github/extensions/daily-command/lib.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanFilters, describeSessions, launchPrompt, rankItems, toMarkdown } from "./lib.mjs";

const issue = (number, extra = {}) => ({ number, title: `T${number}`, url: "https://x", labels: [], assignees: [], ...extra });

test("labels are carried to each item and escaped in Markdown", () => {
    const ranked = rankItems({ issues: [issue(1, { labels: [{ name: "a*b", color: "d73a4a" }] })], prs: [], viewer: "me" }, []);
    assert.deepEqual(ranked.issues[0].labels, [{ name: "a*b", color: "d73a4a" }]);
    assert.ok(toMarkdown({ dateLabel: "d", ...ranked, sessions: [] }).includes("labels: a\\*b"));
});

test("issues carry their assignees", () => {
    const ranked = rankItems({ issues: [issue(1, { assignees: [{ login: "a" }, { login: "b" }] })], prs: [], viewer: "me" }, []);
    assert.deepEqual(ranked.issues[0].assignees, ["a", "b"]);
});

test("sessions waiting on you come first", () => {
    const launches = {
        "issue-1": { status: "needs_input", requestedAt: "2026-01-01" },
        "issue-2": { status: "working", requestedAt: "2026-01-03" },
        "issue-3": { status: "plan_ready", requestedAt: "2026-01-02" },
    };
    const sessions = describeSessions(launches, { prs: [], issues: [] });
    assert.deepEqual(sessions.map((s) => [s.key, s.needsYou]), [["issue-3", true], ["issue-1", true], ["issue-2", false]]);
});

test("priority labels set the order", () => {
    const priority = (...names) => ({ labels: names.map((p) => ({ name: `priority:${p}` })) });
    const data = {
        issues: [issue(1, priority("p3")), issue(2), issue(3, priority("p2")), issue(4, priority("p3", "p0"))],
        prs: [{ number: 9, title: "P", url: "https://x", closingIssuesReferences: [{ number: 1 }] }],
    };
    const { issues } = rankItems(data, []);
    assert.deepEqual(issues.map((i) => [i.number, i.priority]), [[4, "P0"], [2, null], [3, "P2"], [1, "P3"]]);
    assert.deepEqual(issues[0].labels, []);
    assert.equal(issues.at(-1).openPr, 9);
});

test("open and plan attaches the issue and leaves the prompt to the app", () => {
    const prompt = launchPrompt({ number: 1, repo: "o/r", instanceId: "a" });
    assert.ok(prompt.includes("Call open_issue_session"));
    assert.ok(!prompt.includes('"prompt"'));
    assert.ok(prompt.includes("navigate_to"));
});

test("saved filters drop anything unexpected", () => {
    assert.deepEqual(cleanFilters({ labels: ["bug", 1], priorities: "P0", query: {} }), { labels: ["bug"], priorities: [], query: "" });
});

test("untrusted titles are escaped in markdown", () => {
    const item = { number: 1, priority: "P0", url: "https://x", title: "[x](evil)", labels: [] };
    const markdown = toMarkdown({ dateLabel: "d", prs: [], issues: [item], sessions: [] });
    assert.ok(markdown.includes("\\[x\\](evil)"));
});
