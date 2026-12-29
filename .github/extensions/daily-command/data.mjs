// I/O: GitHub through the gh CLI, and private files kept outside the repository.

import { execFile } from "node:child_process";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const home = process.env.COPILOT_HOME || join(homedir(), ".copilot");
const dir = join(home, "extensions", "daily-command", "artifacts");

async function save(path, content) {
    await mkdir(dir, { recursive: true });
    await writeFile(`${path}.tmp`, content, "utf8");
    await rename(`${path}.tmp`, path);
}

async function read(path) {
    try {
        return await readFile(path, "utf8");
    } catch (error) {
        if (error.code === "ENOENT") return null;
        throw error;
    }
}

const statePath = (repo) => join(dir, `state-${repo.replace(/[^\w.-]/g, "_")}.json`);

export async function readState(repo) {
    const raw = await read(statePath(repo));
    return { launches: {}, pins: [], ...(raw ? JSON.parse(raw) : {}) };
}

// Updates are queued so two quick clicks can't overwrite each other.
let queue = Promise.resolve();
export function updateState(repo, change) {
    const next = queue.then(async () => {
        const state = await readState(repo);
        const result = change(state);
        await save(statePath(repo), JSON.stringify(state, null, 2));
        return result;
    });
    queue = next.catch(() => {});
    return next;
}

export async function loadGitHub(cwd) {
    const gh = async (...args) => {
        try {
            const { stdout } = await run("gh", args, { cwd, timeout: 30_000, maxBuffer: 10_000_000, windowsHide: true });
            return stdout;
        } catch (error) {
            throw new Error(`gh ${args.slice(0, 2).join(" ")} failed: ${(error.stderr || error.message).trim()}`);
        }
    };
    const [repo, viewer, issues, prs] = await Promise.all([
        gh("repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"),
        gh("api", "user", "-q", ".login"),
        gh("issue", "list", "--state", "open", "--limit", "100", "--json", "number,title,url,labels,assignees"),
        gh("pr", "list", "--state", "open", "--limit", "100", "--json",
            "number,title,url,labels,isDraft,author,reviewDecision,reviewRequests,statusCheckRollup,mergeable,closingIssuesReferences"),
    ]);
    return { repo: repo.trim(), viewer: viewer.trim(), issues: JSON.parse(issues), prs: JSON.parse(prs) };
}
