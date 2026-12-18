---
summary: Hand recurring work to Copilot with automations, then explore which other workflows are worth automating.
level: Intermediate
duration: ~20 min
---

# Lab 3 — Automate the busywork

Some work isn't a feature: triaging new issues, checking accessibility, keeping dependencies fresh. **Automations** run an agent task on a schedule, each in its own session, so this work happens without you starting it.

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

## Wrap-up

In three labs you went from a plain todo app to a team-ready workflow:

- **Lab 1** — the full loop in the GitHub Copilot app: issue, plan, build, test, validate, PR, merge, and how to watch token and credit usage.
- **Lab 2** — instructions, guardrails, skills, and several agents building one feature in parallel while you stayed the reviewer.
- **Lab 3** — automations that handle recurring work on a schedule.

### Keep learning

- [GitHub Copilot app documentation](https://docs.github.com/copilot/concepts/agents/github-copilot-app)
- [Agent sessions](https://docs.github.com/copilot/how-tos/github-copilot-app/agent-sessions) and [automations](https://docs.github.com/copilot/how-tos/github-copilot-app/using-automations)
- [Best practices for using GitHub Copilot](https://docs.github.com/copilot/get-started/best-practices)
- [Awesome GitHub Copilot](https://github.com/github/awesome-copilot) — community skills, agents, instructions and workshops

## Success criteria

- [ ] A weekly issue-triage automation exists and has run at least once
- [ ] You checked its output and the AI credits it used
- [ ] You created a second automation from the list, or wrote down which one your team needs most
