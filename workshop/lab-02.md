---
summary: Give Copilot the context and guardrails it needs, then plan a bigger feature and build it with several agents working in parallel.
level: Intermediate
duration: ~50 min
---

# Lab 2 — Context, guardrails and multi-agent delivery

In Lab 1 you guided Copilot step by step. Now you'll set it up to work well on its own: teach it your project's rules, make tests a hard requirement, give it reusable skills, and then let several agents build the **Focus board** at once while you review.

## Before you start

You need the result of Lab 1 (natural-language quick add merged into `main`).

> [!TIP]
> **Didn't finish Lab 1?** Your copy includes a `lab-02-start` branch with Lab 1 already done. In a session in your project, send: *"Check out the lab-02-start branch, install dependencies in src/client/ and run the tests."* Then work from that branch.

## Step 1 — Generate project instructions with `/init`

Instructions are read by every session before it starts work, so you stop repeating yourself in prompts.

Start a new session in your project and run:

```text
/init create concise rules for this React + TypeScript todo app in src/client/: how it is structured, how to run and test it, and our conventions
```

> [!NOTE]
> Give `/init` a description, as above. On its own it may ask for more input.

Open the file it creates (in the **Changes** tab) and trim anything vague or wrong. Short, specific rules work better than long ones.

## Step 2 — Improve the context

Repository-wide rules belong in `.github/copilot-instructions.md`. Rules that only apply to some files go in path-specific instruction files. Ask Copilot:

```text
Create .github/instructions/react.instructions.md that applies only to src/client/src/**/*.tsx. Rules: function components and hooks only; keep state logic in pure functions in src/client/src/*.ts, not in components; every interactive element needs an accessible name; no inline styles.
```

> [!TIP]
> You can also add instructions for this repository in the app itself: **Settings** → **Repositories** → your repository → **Instructions**. Use them for personal preferences you don't want to commit.

## Step 3 — Add guardrails: tests must pass

Instructions say *what good looks like*; tests prove it. Add end-to-end tests with Playwright and make them part of the definition of done:

```text
Add Playwright end-to-end tests for the todo app:
- put them in src/client/e2e, with an npm script "test:e2e" that starts the dev server and runs Chromium only
- cover adding, completing, filtering and deleting a task, and the natural-language quick add
- add a job to .github/workflows/ci.yml that installs the Chromium browser and runs test:e2e
Then run both npm test and npm run test:e2e and fix anything that fails.
```

Now make it a rule. Add this to `.github/copilot-instructions.md` (ask Copilot, or edit it yourself):

```text
## Definition of done
- Every change ships with tests: unit tests for logic, Playwright tests for user-facing flows.
- `npm run typecheck`, `npm test` and `npm run test:e2e` in src/client/ must all pass before opening a pull request.
- Do not add new dependencies without asking first.
```

## Step 4 — Use skills for best practices

Skills are folders of instructions (and sometimes scripts) that Copilot loads automatically when a task needs them. Project skills live in `.github/skills/<name>/SKILL.md`.

1. Open **Customize** → **Skills** to see the skills the app already knows about.
2. Add a curated testing skill from a public collection such as [github/awesome-copilot](https://github.com/github/awesome-copilot) or [anthropics/skills](https://github.com/anthropics/skills):

   ```text
   Find a skill for testing web apps with Playwright in https://github.com/anthropics/skills or https://github.com/github/awesome-copilot, add it to .github/skills/ in this repository, and summarise what it will make you do differently.
   ```

3. Write your own skill that captures how *this* team builds features:

   ```text
   Create .github/skills/todo-feature/SKILL.md with front matter (name: todo-feature, description: "Checklist for adding a feature to the Genius Todo app. Use when implementing any new todo app feature.") and a short checklist: extend the Task model in tasks.ts, add reducer actions with unit tests, build the UI with accessible controls, add Playwright tests for the new flow, run all checks.
   ```

4. Run `/skills` to confirm both skills are listed. Run `/skills reload` if you edited one.

## Step 5 — Plan the Focus board

File the next feature:

```text
Create a GitHub issue titled "Focus board" using the feature request template. Do not implement it.

Summary: help people decide what to do next with an urgent/important matrix and a short "My Day" list.

Acceptance criteria:
- Tasks can be marked urgent and/or important; overdue tasks count as urgent automatically
- A "Focus" view (next to the existing list) shows four quadrants: Do first (urgent + important), Schedule (important), Delegate (urgent), Later (neither)
- Tasks can be moved between quadrants with buttons and the keyboard
- "Add to My Day" pins up to 3 tasks to a My Day list at the top; My Day clears at the start of each new day
- Everything is keyboard accessible and persists in localStorage
- Unit tests for the new logic and Playwright tests for moving a task and building My Day
```

Open the issue, select **New session** → **New worktree**, choose **Plan** mode and send:

```text
Plan this issue. Follow our instructions and the todo-feature skill. Split the work into parts that can be built independently and in parallel, say which files each part owns, and stop before editing.
```

Review the plan carefully: are the parts really independent? Do they all agree on the data model? Ask for changes, then approve.

## Step 6 — Build it with multiple agents

`/fleet` splits a task into subtasks, runs the independent ones in parallel as **subagents** (each with its own context), and orchestrates the results. In the planning session, send:

```text
/fleet Implement the approved plan. Use one subagent for the focus-board model and reducer with unit tests, one for the Focus view and My Day UI, and one for the Playwright tests. Integrate the results, then run the type check, unit tests and end-to-end tests and fix any failures.
```

Watch the subagents work. Each reports back to the orchestrator, which merges their output and resolves conflicts.

> [!NOTE]
> Running agents in parallel finishes sooner but can use more AI credits. It pays off when the subtasks really are independent, which is why the plan step matters.

**Go further (optional):**

- **Custom agent** — create `.github/agents/test-reviewer.md` describing a reviewer that looks only for missing or weak tests, then pick it with `/agent` and ask it to review the branch.
- **Across sessions** — `/spawn` starts a focused child session, and `/orchestrate` coordinates work across several sessions or repositories.

## Step 7 — Review the agents' work and approve the PR

You're still the one who signs off.

1. Read the plan again, then the **Changes** tab. Does the code match what was agreed?
2. Try the Focus board in the integrated browser: move tasks between quadrants with the keyboard, build a My Day list.
3. **Create PR**, and check that CI runs both the unit and the Playwright jobs.
4. Request a Copilot review (paid plans) or review it yourself, ask for fixes where needed.
5. When everything is green, turn on **Agent Merge**.

## Success criteria

- [ ] `.github/copilot-instructions.md` and a path-specific instructions file describe your project
- [ ] Playwright tests run locally and in CI, and the instructions require them to pass
- [ ] At least two skills are listed by `/skills`, including your own `todo-feature` skill
- [ ] The Focus board was planned in **Plan** mode and built with `/fleet`
- [ ] You reviewed the agents' work, and the pull request merged with green checks
