// Copilot hook: runs when the agent finishes a turn (agentStop).
// If a check fails, the problems go back to the agent for one more turn.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const MAX_OUTPUT = 4000;

const SECRET_PATTERNS = [
  ["GitHub token", /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})/],
  ["AWS access key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["private key", /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/],
];

function typecheck() {
  const result = spawnSync("npm run typecheck", { cwd: ROOT, shell: true, encoding: "utf8" });
  if (result.status === 0) return null;
  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`.trim();
  return `\`npm run typecheck\` failed:\n${output.slice(0, MAX_OUTPUT)}`;
}

function git(...args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).split("\0").filter(Boolean);
}

function scanForSecrets() {
  // Uncommitted files only: staged, unstaged and new, but not git-ignored.
  const files = new Set([
    ...git("diff", "--name-only", "--diff-filter=d", "-z", "HEAD"),
    ...git("ls-files", "--others", "--exclude-standard", "-z"),
  ]);

  const findings = [];
  for (const file of files) {
    const fullPath = path.join(ROOT, file);
    if (!existsSync(fullPath) || !statSync(fullPath).isFile()) continue;
    readFileSync(fullPath, "utf8").split("\n").forEach((line, index) => {
      for (const [type, pattern] of SECRET_PATTERNS) {
        // Never include the matched text: it would put the secret in the chat.
        if (pattern.test(line)) findings.push(`- ${file}:${index + 1} (${type})`);
      }
    });
  }
  if (findings.length === 0) return null;
  return `Possible secrets in uncommitted files. Remove them, and don't repeat their values:\n${findings.join("\n")}`;
}

const input = JSON.parse(readFileSync(0, "utf8") || "{}");

// The agent has already had its extra turn, so let it finish instead of looping.
if (!input.stop_hook_active) {
  const problems = [typecheck(), scanForSecrets()].filter(Boolean);
  if (problems.length > 0) {
    console.log(JSON.stringify({ decision: "block", reason: problems.join("\n\n") }));
  }
}
