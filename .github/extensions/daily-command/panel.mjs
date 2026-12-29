// One loopback server per open canvas panel.

import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { loadGitHub, readState, updateState } from "./data.mjs";
import { describeSessions, launchPrompt, MODES, rankItems, statusPrompt, toMarkdown } from "./lib.mjs";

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
            .catch((error) => (github = { repo: "", viewer: "", issues: [], prs: [], ...github, at: Date.now(), error: error.message }))
            .finally(() => (loading = null));
        return loading;
    }

    panel.brief = async (force = false) => {
        const data = await load(force);
        const now = new Date();
        const state = data.repo ? await readState(data.repo) : { launches: {}, pins: [] };
        const ranked = rankItems(data, state.pins);
        const brief = {
            repo: data.repo,
            error: data.error,
            dateLabel: now.toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
            ...ranked,
            sessions: describeSessions(state.launches, ranked),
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
        "POST /refresh": () => panel.brief(true),
        "POST /launch": async ({ key, mode }) => {
            const repo = await repoName();
            const item = [...github.issues.map((i) => `issue-${i.number}`), ...github.prs.map((p) => `pr-${p.number}`)];
            if (!item.includes(key) || !MODES.includes(mode)) throw new HttpError(400, "That item isn't open any more.");
            await updateState(repo, (state) => {
                if (ACTIVE.includes(state.launches[key]?.status)) throw new HttpError(409, "A session is already running for that item.");
                const at = new Date().toISOString();
                state.launches[key] = { status: "requested", mode, requestedAt: at, updatedAt: at };
            });
            const [kind, number] = key.split("-");
            try {
                await panel.session.send({ prompt: launchPrompt({ kind, number: Number(number), repo, mode, instanceId }) });
            } catch (error) {
                await updateState(repo, (state) => delete state.launches[key]);
                throw error;
            }
            return panel.brief();
        },
        "POST /sessions/check": async () => {
            const sessions = (await panel.brief()).sessions.filter((s) => s.sessionId);
            if (!sessions.length) throw new HttpError(409, "No launched sessions to check yet.");
            await panel.session.send({ prompt: statusPrompt({ sessions, instanceId }) });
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
        "POST /pin": async ({ key }) => {
            if (!/^(issue|pr)-\d+$/.test(key)) throw new HttpError(400, "Unknown item.");
            await updateState(await repoName(), (state) => {
                state.pins = state.pins.includes(key) ? state.pins.filter((p) => p !== key) : [...state.pins, key];
            });
            return panel.brief();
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
