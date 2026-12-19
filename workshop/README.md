---
summary: Three hands-on labs from Microsoft AI Genius. Turn plain-language requests into issues, plans, tested code, pull requests and automations with the GitHub Copilot app.
duration: ~2.5 hr
---

# From Natural Language to Real Action with the GitHub Copilot App

In this workshop you'll use the **GitHub Copilot app** to grow **Genius Todo**, a small React + TypeScript todo app, from a basic list into something smarter, describing what you want in plain language and staying in control of every change.

## What you'll build

| Feature | What it does |
|---------|--------------|
| **Natural-language quick add** (Lab 1) | Type `Call mum tomorrow 6pm #family !high` and get a task with a due date, tag and priority |
| **Focus board** (Lab 2) | An urgent/important matrix plus a short *My Day* list, so you always know what to do next |
| **Weekly issue triage** (Lab 3) | An automation that reviews new issues every Monday and ranks them for you |
| **Software factory board** (Lab 3) | A canvas in the Copilot app that hands each issue to an agent to triage, plan and build, and tracks its PR to done |

## What you'll learn

By the end of the workshop you will be able to:

1. **Run the full development loop in the Copilot app** — issue, plan, build, test, validate, pull request and merge
2. **Keep an eye on cost** — read token, AI credit and context usage for a session
3. **Give Copilot context and guardrails** — `/init`, custom instructions, and tests that must pass
4. **Use skills and multiple agents** — load best practices automatically and build one feature with several agents in parallel
5. **Automate recurring work** — schedule agent tasks and decide what is worth automating

## Labs

| | Lab | Level | Time |
|---|-----|-------|------|
| 0 | [Prerequisites and setup][ex0] | Setup | ~10 min |
| 1 | [Meet the GitHub Copilot app: from issue to merged PR][lab1] | Beginner | ~45 min |
| 2 | [Context, guardrails and multi-agent delivery][lab2] | Intermediate | ~50 min |
| 3 | [Automations and a software factory][lab3] | Intermediate | ~40 min |

> [!NOTE]
> Lab 2 builds on Lab 1. If you fall behind, your copy of the repository includes a `lab-02-start` branch with Lab 1 already done.

## Tips for success

1. **Be specific** — say what done looks like; acceptance criteria beat vague requests
2. **Plan first** — use **Plan** mode for anything ambiguous or hard to undo
3. **Review everything** — read the **Changes** tab as you would a colleague's pull request
4. **Watch your context** — start a fresh session when the context fills up

## Support

- **During the workshop:** raise your hand or ask in the chat
- **After the workshop:** open an issue in [this repository](https://github.com/binarytrails-ai/ai-genius-copilot-app/issues)

[ex0]: ./00-prereqs.md
[lab1]: ./lab-01.md
[lab2]: ./lab-02.md
[lab3]: ./lab-03.md
