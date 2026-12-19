---
summary: Hand recurring work to Copilot with automations, then run your backlog through a software factory canvas — triage, plan, build and review from one board.
level: Intermediate
duration: ~40 min
---

# Lab 3 — Automations & a software factory

Some work isn't a feature: triaging new issues, checking accessibility, keeping dependencies fresh. **Automations** run an agent task on a schedule, each in its own session, so this work happens without you starting it. In the second half you'll go further and run your whole backlog from a **canvas**: a board where each issue is handed to an agent to triage, plan and build, while you review.

## How automations work

Open **Automations** in the sidebar.

| Choice | Options |
|--------|---------|
| **Where it runs** | **Local** automations run on your computer, so it must be on. **Run in the cloud** runs even when your computer is off; it needs Copilot cloud agent enabled for the repository, and you set AI credit limits per run, day, week or month. |
| **Who sees it** | **Personal** or **Shared** with others who have access. This can't be changed later. |
| **How you create it** | **Create with Copilot** (describe it in plain language) or **Create manually** (fill in the form). |

Every automation can also be run on demand with its ▶ (play) button.

## Step 1 — Create a weekly issue triage

1. Select **Create automation** → **Create with Copilot**.
2. Describe it:

   ```text
   Every Monday at 9:00, review the open issues in my genius-todo repository that were created in the last week. Produce a summary table ranked by severity and priority, with a one-line suggested next step for each. Do not change, label or close any issues.
   ```

3. Check the form Copilot fills in: project `genius-todo`, **Autopilot** mode, the **Auto** model and a weekly schedule. Keep it **Personal** and **Local** for now.
4. Create it, then select ▶ to run it immediately.

## Step 2 — Inspect the run

Open the session the automation created. Check:

- Did it stay read-only, as you asked?
- Is the table useful enough that you'd act on it on a Monday morning?
- How many AI credits did the run use? (Use the usage control or `/usage`, as in Lab 1.)

If the output isn't right, edit the automation's prompt and run it again. Treat the prompt like code: small, specific changes.

> [!CAUTION]
> Automations run in **Autopilot**. Start with read-only tasks, give them clear limits ("do not change…"), and only let an automation open pull requests once you trust its output.

## Step 3 — What else could you automate?

Pick one from this list and create it the same way.

| Automation | Schedule | What it does |
|------------|----------|--------------|
| **Daily stand-up notes** | Weekdays 8:45 | Summarises yesterday's sessions, merged PRs and open reviews — `/chronicle standup` does this on demand |
| **Accessibility audit** | Weekly | Checks the todo app for missing labels, contrast and keyboard traps, and files an issue for each finding |
| **CI failure fixer** | Daily | Finds pull requests with failing checks and runs `/pr-fix-checks` on them |
| **Dependency updates** | Weekly | Updates npm packages in `app/`, runs all tests, and opens one PR only if everything passes |
| **Stale issue sweep** | Monthly | Lists issues with no activity for 60 days and suggests closing or re-scoping each |
| **Release notes** | Before each release | Drafts release notes from pull requests merged since the last tag |
| **Flaky test hunter** | Nightly | Runs the Playwright suite several times and reports tests that pass and fail inconsistently |

## Step 4 — Run a software factory

A **canvas** is a panel that an extension adds to the Copilot app, with its own UI and actions the agent can call. Your repository already contains one: `.github/extensions/software-factory/`. It turns your GitHub issues into a production line:

| Column | What it means on GitHub | Card button |
|--------|-------------------------|-------------|
| **Inbox** | Open issue with no `factory:*` label | **Triage** — agent adds priority and type labels and a triage comment |
| **Triaged** | `factory:triaged` | **Plan** — agent posts an implementation plan as a comment, no code changes |
| **Planned** | `factory:planned` | **Build** — agent implements on a branch, runs the tests, opens a PR |
| **Building** | `factory:building` | Live status from the agent |
| **Review** | `factory:review` | PR link with its checks status |
| **Done** | Closed in the last 14 days | — |

The stage is stored as a **label**, so the board survives restarts and anyone looking at the issues on GitHub sees the same thing. Use ← / → on a card to move it by hand.

### 4.1 Seed a backlog

In a new session in `genius-todo`, ask Copilot to file some work:

```text
Create four GitHub issues in this repository, each with a short description and acceptance criteria:
1. Dark mode toggle that remembers the choice
2. Export tasks to CSV
3. Undo delete with a 5-second toast
4. Keyboard shortcuts: n for new task, / to focus search
```

### 4.2 Open the canvas

1. The canvas needs its dependency, the Copilot SDK, installed once:

   ```text
   Run npm install in .github/extensions/software-factory
   ```

2. Start a **new session** in `genius-todo` so the extension loads, then ask:

   ```text
   Open the Software Factory canvas
   ```

   You can also open it from **Customize → Canvas**. The four new issues appear in **Inbox**.

> [!NOTE]
> The canvas reads and labels issues with your GitHub sign-in from the GitHub CLI (`gh auth token`) or a `GITHUB_TOKEN` environment variable. If the board shows an error, run `gh auth login` and select **↻ Refresh**.

### 4.3 Triage, plan, build

1. Select **Triage inbox**. The agent triages all four issues in parallel; watch the cards pulse, then move to **Triaged** with priority and type chips. Open one issue on GitHub to see the labels and the triage comment.
2. On the top card in **Triaged** (the highest priority), select **Plan**. Read the *Implementation plan* comment it posts. Not happy? Reply on the issue with what to change and select **Plan** again.
3. Select **Build**. The card moves to **Building** with live status (☰ shows the activity log). When the PR is open it moves to **Review** with a checks badge.
4. Select **Open PR**, review the change as you did in Lab 1, and merge it with **Agent Merge**. The issue closes and the card lands in **Done**.

> [!TIP]
> You stay in control at every arrow: nothing is planned, built or merged until you press the button or merge the PR. The canvas only writes labels and comments; code changes happen in a pull request you review.

### 4.4 Connect it to automations

Your factory gets more useful when issues arrive already triaged. Edit the Step 1 automation so it applies `priority:*`, `type:*` and `factory:triaged` labels instead of only reporting. Next Monday the board fills itself, and you only choose what to plan and build.

### Build your own canvas

This canvas is ordinary JavaScript: `extension.json` declares the canvas, its actions and the tools the agent uses to report progress; `extension.mjs` wires them to the Copilot SDK; `public/index.html` is the board. To make your own, run `/create-canvas` in a session and describe what you want — for example a release dashboard or a dependency map.

## Wrap-up

In three labs you went from a plain todo app to a team-ready workflow:

- **Lab 1** — the full loop in the GitHub Copilot app: issue, plan, build, test, validate, PR, merge, and how to watch token and credit usage.
- **Lab 2** — instructions, guardrails, skills, and several agents building one feature in parallel while you stayed the reviewer.
- **Lab 3** — automations that handle recurring work on a schedule, and a software factory canvas that moves issues from triage to merged PR while you review.

### Keep learning

- [GitHub Copilot app documentation](https://docs.github.com/copilot/concepts/agents/github-copilot-app)
- [Agent sessions](https://docs.github.com/copilot/how-tos/github-copilot-app/agent-sessions) and [automations](https://docs.github.com/copilot/how-tos/github-copilot-app/using-automations)
- [Working with canvas extensions](https://docs.github.com/copilot/how-tos/github-copilot-app/working-with-canvas-extensions) and the [Accessibility Kanban](https://github.com/github/awesome-copilot/tree/main/extensions/accessibility-kanban) canvas this one is modelled on
- [Best practices for using GitHub Copilot](https://docs.github.com/copilot/get-started/best-practices)
- [Awesome GitHub Copilot](https://github.com/github/awesome-copilot) — community skills, agents, instructions and workshops

## Success criteria

- [ ] A weekly issue-triage automation exists and has run at least once
- [ ] You checked its output and the AI credits it used
- [ ] You created a second automation from the list, or wrote down which one your team needs most
- [ ] The Software Factory canvas shows your issues, and **Triage inbox** labelled them
- [ ] One issue went Plan → Build → Review → Done through the board, with a PR you reviewed and merged
