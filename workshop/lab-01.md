---
summary: Get to know the GitHub Copilot app by taking one feature of the Genius Todo app all the way from a GitHub issue to a merged pull request.
level: Beginner
duration: ~45 min
---

# Lab 1 — Meet the GitHub Copilot app: from issue to merged PR

You'll add **natural-language quick add** to Genius Todo: type `Call mum tomorrow 6pm #family !high` and get a task titled *Call mum*, due tomorrow at 18:00, tagged *family*, with high priority.

Along the way you'll use the loop that real teams use, with Copilot doing the heavy lifting and you staying in charge:

1. File an issue with details of what needs to be done.
2. Create a plan of what needs to be built.
3. Build and review the code.
4. Run the tests to validate the code.
5. Manually validate the new functionality.
6. Create a pull request.
7. Once the code is reviewed and CI passes, merge it.

## Tour the app

Take two minutes to find your way around.

| Area | What it's for |
|------|---------------|
| **New** | Start a session in a repository, or a **Chat** that isn't tied to one |
| **Pull requests** / **Issues** | Your PRs and issues across repositories, with filters |
| **Automations** | Agent tasks that run on a schedule (Lab 3) |
| **Customize** | Plugins, **Skills**, **MCP** servers and Canvas extensions (Lab 2) |
| **Projects** | Your repositories, with their sessions listed underneath |

Below the prompt box of every session you'll find:

- **Mode** — **Interactive** (you guide each step), **Plan** (Copilot proposes a plan and waits for approval before editing) or **Autopilot** (Copilot works through the task on its own).
- **Tool permissions** — **Ask every time**, **Assisted** or **Approve all**. Stay on **Ask every time** or **Assisted** for this lab so you see each action before it runs.
- **Workspace** — **New worktree** gives the session its own branch and folder, so several sessions can work in parallel without stepping on each other.
- **Model** — the model and reasoning effort for this session.

In the prompt box, type `#` to reference an issue, `@` to reference a file and `/` for commands.

## Step 0 — Get to know the codebase

Start a session in your `zava-brew` project (**Interactive** mode, **Current checkout**) and send:

```text
Explain this repository to me in a few bullet points: what the app in src/client/ does, how state is managed, and how it is tested. Then install the dependencies in src/client/, run the tests, start the dev server and open the app in the integrated browser.
```

Approve the commands as Copilot asks. Add a couple of tasks in the integrated browser to see the starting point.

## Step 1 — File the issue

Good results start with a clear issue. In the same session, send:

```text
Create a GitHub issue in this repository titled "Natural-language quick add" using the feature request template. Do not implement it.

Summary: let people type a task the way they would say it, and turn it into a structured task.

Acceptance criteria:
- "Call mum tomorrow 6pm #family !high" creates a task titled "Call mum", due tomorrow at 18:00, tagged "family", with high priority
- Dates: today, tonight, tomorrow, weekday names (optionally with "on" or "next") and "in N days"
- Times: 6pm, 6:30pm and 18:00, optionally preceded by "at"
- Any number of #tags, and !high / !med / !low for priority
- Anything that isn't recognised stays in the title
- Tasks show their due date, tags and priority as small chips; overdue tasks stand out
- While typing, a preview under the input shows what will be added
- Unit tests for the parser and a component test for the UI; all existing tests still pass
```

Open **Issues** in the sidebar and find your new issue under **Created by me**.

## Step 2 — Plan before you build

1. Open the issue and select **New session**.
2. Choose **New worktree**, set the mode to **Plan**, and keep your model.
3. Send:

```text
Plan how to implement this issue. Keep the parser in a separate, pure module with no new dependencies, list the files you'll change and the tests you'll add, and stop before making any edits.
```

Read the plan. Ask for at least one change — for example *"Also handle 'next monday' and add a test for an invalid time like 13pm."* When you're happy, approve it and choose **Interactive** to continue.

> [!TIP]
> Plan mode is worth it for anything ambiguous, cross-cutting or expensive to undo. Fixing a plan costs far fewer tokens than fixing code.

## Step 3 — Build and review the code

Let Copilot implement the plan, approving actions as it asks. Then open the right-hand flyout and select the **Changes** tab. Read every file's diff, as you would a colleague's pull request.

Ask for one refinement using an `@` file reference, for example:

```text
In @src/client/src/parseTask.ts, add a short comment above each regular expression explaining what it matches.
```

## Step 4 — Run the tests

```text
Run the type check and the full test suite in src/client/. If anything fails, fix it and run them again. Then tell me which new tests you added and which edge cases they cover.
```

You should see the original tests plus new parser and component tests, all passing.

## Step 5 — Validate it yourself

Open the app in the integrated browser (ask Copilot to start the dev server if it isn't running) and try these:

| Type this | You should get |
|-----------|----------------|
| `Call mum tomorrow 6pm #family !high` | *Call mum* · high · Tomorrow 18:00 · #family |
| `Pay rent in 3 days #home` | *Pay rent* · a date three days out · #home |
| `Standup at 9:30am !med` | *Standup* · medium · Today 09:30 |
| `Read chapter 13pm` | *Read chapter 13pm*, with no chips (13pm isn't a time) |

Want to polish the UI? Use the browser's element picker to select a chip and ask Copilot to restyle just that element.

## Step 6 — Create the pull request

1. In the session toolbar, select **Create PR** (or type `/pr-open`).
2. Review the generated title and description: does it link the issue and explain how to test?
3. **Paid plans:** on GitHub, open **Reviewers** and request **Copilot**. Read its comments in **Files changed** and apply a **Fix** or reply.
   **Copilot Free:** review the diff yourself and leave at least one comment.

## Step 7 — Let CI pass, then merge

The repository's **CI** workflow type-checks, tests and builds the app on every pull request.

- If a check fails, run `/pr-fix-checks` in the session and let Copilot fix it.
- When checks are green, turn on **Agent Merge** (or run `/pr-merge`). Copilot addresses review comments, fixes failing checks, resolves conflicts and merges once everything is green.

Pull `main` and try the feature once more.

## How many tokens did that cost?

Every session tracks what it uses. Open the **usage control** to the left of the microphone, next to **Send**:

| Tab | What it shows |
|-----|---------------|
| **Plan** | Usage against your Copilot plan, when that information is available |
| **Session** | AI credits used by the current session |
| **Tokens** | Input, cached, output and reasoning tokens |
| **Context** | How much of the model's context window is in use |

You can also type:

- `/usage` — usage and rate-limit details for your plan
- `/context` — how full this session's context is
- `/chronicle cost-tips` — suggestions to reduce cost based on how you've been working

> [!TIP]
> Most bad results are context problems. When **Context** gets close to full, start a fresh session for the next task rather than pushing on.

## Success criteria

- [ ] An issue describes the feature with clear acceptance criteria
- [ ] You reviewed and adjusted a plan before any code was written
- [ ] You read the diff in the **Changes** tab
- [ ] All tests pass locally and in CI
- [ ] You validated the feature in the browser
- [ ] The pull request is merged
- [ ] You know where to see tokens, AI credits and context usage
