// Run with: node --test .github/extensions/daily-command/lib.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { describeSessions, launchPrompt, rankItems, toMarkdown } from "./lib.mjs";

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

test("labels, pins and open PRs change the order", () => {
    const data = {
        viewer: "me",
        issues: [issue(1), issue(2), issue(3, { labels: [{ name: "bug" }] }), issue(4, { labels: [{ name: "question" }] })],
        prs: [{ number: 9, title: "P", url: "https://x", isDraft: true, closingIssuesReferences: [{ number: 1 }] }],
    };
    assert.deepEqual(rankItems(data, []).issues.map((i) => i.number), [3, 2, 4, 1]);
    assert.equal(rankItems(data, ["issue-4"]).issues[0].number, 4);
});

test("untrusted titles are escaped in markdown and left out of prompts", () => {
    const item = { number: 1, level: "Now", url: "https://x", title: "[x](evil)", labels: [], reasons: [] };
    const markdown = toMarkdown({ dateLabel: "d", prs: [], issues: [item], sessions: [] });
    assert.ok(markdown.includes("\\[x\\](evil)"));
    assert.ok(!launchPrompt({ kind: "issue", number: 1, repo: "o/r", mode: "plan", instanceId: "a" }).includes("evil"));
});
