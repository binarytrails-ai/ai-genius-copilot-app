#!/usr/bin/env node
"use strict";

// Seeds a fork with the Zava Brew workshop labels and issues.
// Issues are defined in .github/workshop-issues/*.md (front matter: title, labels).

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const UPSTREAM_REPOSITORY = "binarytrails-ai/ai-genius-copilot-app";
const ISSUES_DIR = path.join(".github", "workshop-issues");

const USAGE = `Set up the Zava Brew workshop in your fork.

Creates the labels and issues the labs start from. Safe to run again: labels
are updated and issues that already exist (same title) are skipped.

Usage:
  node .github/scripts/setup-workshop.cjs --dry-run
  node .github/scripts/setup-workshop.cjs --yes

Options:
  --dry-run                  Print the target and planned changes without making them.
  --yes                      Confirm changes to the displayed repository.
  --allow-shared-repository  Allow changes to a repository you don't own.
  --help                     Show this help.

Requirements: gh (signed in with gh auth login), Node.js
`;

const args = process.argv.slice(2);
const known = ["--dry-run", "--yes", "--allow-shared-repository", "--help", "-h"];
if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(USAGE);
  process.exit(0);
}
const unknown = args.filter((a) => !known.includes(a));
if (unknown.length > 0) {
  console.error(`Unknown option: ${unknown[0]}`);
  process.stderr.write(USAGE);
  process.exit(1);
}
const dryRun = args.includes("--dry-run");
const confirmed = args.includes("--yes");
const allowShared = args.includes("--allow-shared-repository");
if (dryRun && confirmed) {
  console.error("Use either --dry-run to preview or --yes to make changes, not both.");
  process.exit(1);
}

const log = (m) => console.error(m);

function run(file, fileArgs, { allowFailure = false } = {}) {
  const r = spawnSync(file, fileArgs, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  if (r.error) throw r.error;
  if (!allowFailure && r.status !== 0) {
    const detail = (r.stderr || r.stdout || "").trim();
    throw new Error(`${file} ${fileArgs.join(" ")} failed${detail ? `:\n${detail}` : ""}`);
  }
  return { status: r.status ?? 1, stdout: (r.stdout || "").trim() };
}

const ghJson = (a) => {
  const out = run("gh", a).stdout;
  return out ? JSON.parse(out) : null;
};

function parseRepository(remoteUrl) {
  const url = remoteUrl.trim().replace(/\.git$/i, "");
  const m =
    url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)$/i) ||
    url.match(/^git@github\.com:([^/]+)\/([^/]+)$/i) ||
    url.match(/^ssh:\/\/git@github\.com\/([^/]+)\/([^/]+)$/i);
  return m ? `${m[1]}/${m[2]}` : "";
}

function parseIssueFile(file) {
  const text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  if (!meta.title) throw new Error(`${file}: front matter needs a title`);
  const labels = (meta.labels || "").split(",").map((l) => l.trim()).filter(Boolean);
  return { title: meta.title, labels, body: m[2].trim() + "\n" };
}

const LABEL_COLOURS = {
  enhancement: "a2eeef",
  board: "d4c5f9",
  loyalty: "fbca04",
  specials: "f9d0c4",
  data: "c5def5",
  kiosk: "0e8a16",
};

// Not used by any workshop issue; the Daily command canvas ranks issues by them.
const PRIORITY_LABELS = {
  "priority:p0": { colour: "b60205", description: "Broken or blocking: fix today" },
  "priority:p1": { colour: "d93f0b", description: "Do this week" },
  "priority:p2": { colour: "fbca04", description: "Normal priority" },
  "priority:p3": { colour: "c2e0c6", description: "Nice to have" },
};

function main() {
  const probe = process.platform === "win32" ? "where" : "which";
  if (run(probe, ["gh"], { allowFailure: true }).status !== 0) {
    throw new Error("Missing required command: gh (https://cli.github.com)");
  }

  if (!fs.existsSync(ISSUES_DIR)) {
    throw new Error(`Could not find ${ISSUES_DIR}. Run this from the repository root.`);
  }
  const issues = fs
    .readdirSync(ISSUES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => parseIssueFile(path.join(ISSUES_DIR, f)));

  const originUrl = run("git", ["remote", "get-url", "origin"]).stdout;
  const originRepo = parseRepository(originUrl);
  if (!originRepo) {
    throw new Error(`Could not identify a GitHub repository from the origin remote: ${originUrl}`);
  }

  if (!dryRun) run("gh", ["auth", "status"]);

  const view = ghJson(["repo", "view", originRepo, "--json", "nameWithOwner,hasIssuesEnabled"]);
  const repo = view.nameWithOwner;
  const user = run("gh", ["api", "user", "--jq", ".login"]).stdout;
  process.env.GH_REPO = repo;

  log(`Repository: ${repo}`);

  if (!dryRun && !confirmed) {
    throw new Error(
      "No changes were made. Check the repository above, preview with --dry-run, then rerun with --yes.",
    );
  }

  const targetsUpstream = repo.toLowerCase() === UPSTREAM_REPOSITORY.toLowerCase();
  const notOwner = repo.split("/")[0].toLowerCase() !== user.toLowerCase();
 if (!dryRun && (targetsUpstream || notOwner) && !allowShared) {
   throw new Error(
     `Refusing to change "${repo}": it isn't your fork. Use your own fork, or add --allow-shared-repository with --yes if this is intentional.`,
   );
 }

  if (!view.hasIssuesEnabled) {
    if (dryRun) {
      log("[dry-run] would enable GitHub Issues");
    } else {
      log("Enabling GitHub Issues...");
      run("gh", ["repo", "edit", repo, "--enable-issues"]);
    }
  }

  const labelNames = [...new Set([...issues.flatMap((i) => i.labels), ...Object.keys(PRIORITY_LABELS)])];
  const existingLabels = dryRun && !view.hasIssuesEnabled
    ? []
    : (ghJson(["label", "list", "--limit", "200", "--json", "name"]) || []).map((l) => l.name);

  log("Ensuring labels...");
  for (const name of labelNames) {
    const exists = existingLabels.includes(name);
    const { colour = LABEL_COLOURS[name] || "ededed", description } = PRIORITY_LABELS[name] || {};
    if (dryRun) {
      log(`[dry-run] would ${exists ? "keep" : "create"} label: ${name}`);
    } else if (!exists) {
      run("gh", ["label", "create", name, "--color", colour, ...(description ? ["--description", description] : [])]);
      log(`Created label: ${name}`);
    }
  }

  const existingIssues = dryRun && !view.hasIssuesEnabled
    ? []
    : ghJson(["issue", "list", "--state", "all", "--limit", "200", "--json", "number,title"]) || [];

  log("Ensuring issues...");
  for (const issue of issues) {
    const found = existingIssues.find((i) => i.title === issue.title);
    if (found) {
      log(`Issue exists: #${found.number} ${issue.title}`);
      continue;
    }
    if (dryRun) {
      log(`[dry-run] would create issue: ${issue.title} [${issue.labels.join(", ")}]`);
      continue;
    }
    const bodyFile = path.join(os.tmpdir(), `zava-brew-issue-${process.pid}-${Date.now()}.md`);
    fs.writeFileSync(bodyFile, issue.body, "utf8");
    try {
      const a = ["issue", "create", "--title", issue.title, "--body-file", bodyFile];
      for (const l of issue.labels) a.push("--label", l);
      run("gh", a);
      log(`Created issue: ${issue.title}`);
    } finally {
      fs.rmSync(bodyFile, { force: true });
    }
  }

  log("");
  log(
    dryRun
      ? "Dry run complete. No changes were made. Check the Repository line, then rerun with --yes."
      : "Setup complete. Open the Issues tab on your fork to see the workshop issues.",
  );
}

try {
  main();
} catch (error) {
  console.error("");
  console.error(`Setup failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
