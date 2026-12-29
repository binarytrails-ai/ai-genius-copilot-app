// One loopback server per open canvas panel.

import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { loadGitHub, readState, updateState } from "./data.mjs";
import { cleanFilters, describeSessions, launchPrompt, rankItems, statusPrompt, toMarkdown } from "./lib.mjs";

const STALE_AFTER = 5 * 60_000;
const ACTIVE = ["requested", "working", "plan_ready", "needs_input"];

class HttpError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

export async function createPanel(instanceId) {
    const token = randomBytes(24).toString("hex");
    let github = null;
    let loading = null;
    let host = "";
    const panel = { session: null, cwd: undefined };

    function load(force) {
        if (!force && github && Date.now() - github.at < STALE_AFTER) return github;
        loading ??= loadGitHub(panel.cwd)
            .then((data) => (github = { ...data, at: Date.now(), error: null }))
            // Keep showing the last good data if a later refresh fails.
            .catch((error) => (github = { repo: "", issues: [], prs: [], ...github, at: Date.now(), error: error.message }))
            .finally(() => (loading = null));
        return loading;
    }

    panel.brief = async (force = false) => {
        const data = await load(force);
        const now = new Date();
        const state = data.repo ? await readState(data.repo) : { launches: {} };
        const ranked = rankItems(data);
        const brief = {
            repo: data.repo,
            error: data.error,
            dateLabel: now.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
            ...ranked,
            sessions: describeSessions(state.launches, ranked),
            filters: cleanFilters(state.filters),
        };
        return { ...brief, markdown: toMarkdown(brief) };
    };

    async function repoName() {
        const data = await load(false);
        if (!data.repo) throw new HttpError(502, data.error ?? "Couldn't read this repository.");
        return data.repo;
    }

    const routes = {
        "GET /state": () => panel.brief(),
        "POST /refresh": async () => {
            const brief = await panel.brief(true);
            // Idle sessions are checked too, so archived or finished ones become done.
            // PR sessions aren't shown in the canvas, so they aren't checked.
            const sessions = brief.sessions.filter((s) => s.kind === "issue" && s.sessionId && !["done", "failed"].includes(s.status));
            if (sessions.length) await panel.session.send({ prompt: statusPrompt({ sessions, instanceId }) });
            return { ...brief, checking: sessions.length };
        },
        "POST /launch": async ({ key }) => {
            const repo = await repoName();
            const issue = github.issues.find((i) => `issue-${i.number}` === key);
            if (!issue) throw new HttpError(400, "That issue isn't open any more.");
            await updateState(repo, (state) => {
                const launch = state.launches[key];
                if (ACTIVE.includes(launch?.status) || (launch?.sessionId && !["done", "failed"].includes(launch.status))) {
                    throw new HttpError(409, "That issue already has a session.");
                }
                const at = new Date().toISOString();
                state.launches[key] = { status: "requested", requestedAt: at, updatedAt: at };
            });
            try {
                await panel.session.send({ prompt: launchPrompt({ number: issue.number, repo, instanceId }) });
            } catch (error) {
                await updateState(repo, (state) => delete state.launches[key]);
                throw error;
            }
            return panel.brief();
        },
        "POST /sessions/open": async ({ key }) => {
            const { launches } = await readState(await repoName());
            const sessionId = launches[key]?.sessionId;
            if (!sessionId) throw new HttpError(409, "That session hasn't reported its ID yet.");
            await panel.session.send({ prompt: `[Daily command canvas] Use navigate_to to open session "${sessionId}".` });
            return panel.brief();
        },
        "POST /sessions/forget": async ({ key }) => {
            await updateState(await repoName(), (state) => delete state.launches[key]);
            return panel.brief();
        },
        "POST /filters": async (filters) => {
            await updateState(await repoName(), (state) => {
                state.filters = cleanFilters(filters);
            });
            return {};
        },
    };

    const server = createServer(async (req, res) => {
        const reply = (status, body, type = "application/json") => {
            res.writeHead(status, { "Content-Type": `${type}; charset=utf-8`, "Cache-Control": "no-store" });
            res.end(type === "application/json" ? JSON.stringify(body) : body);
        };
        try {
            // The Host check blocks DNS rebinding; the token stops other pages from launching agents.
            if (req.headers.host !== host) return reply(403, { error: "Forbidden" });
            const path = req.url.split("?")[0];
            if (req.method === "GET" && path === "/") {
                const html = await readFile(new URL("./ui.html", import.meta.url), "utf8");
                return reply(200, html.replace("__TOKEN__", token), "text/html");
            }
            const route = routes[`${req.method} ${path}`];
            if (!route) return reply(404, { error: "Not found" });
            if (req.headers["x-canvas-token"] !== token) return reply(403, { error: "Forbidden" });
            let raw = "";
            for await (const chunk of req) {
                raw += chunk;
                if (raw.length > 200_000) throw new HttpError(413, "That's too large.");
            }
            reply(200, await route(raw ? JSON.parse(raw) : {}));
        } catch (error) {
            reply(error.status ?? 500, { error: error.message });
        }
    });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    host = `127.0.0.1:${server.address().port}`;

    panel.url = `http://${host}/`;
    panel.repoName = repoName;
    panel.close = () => {
        server.closeAllConnections();
        return new Promise((resolve) => server.close(() => resolve()));
    };
    return panel;
}
