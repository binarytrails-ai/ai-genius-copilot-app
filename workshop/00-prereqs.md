---
summary: Get your GitHub account, Copilot plan and the GitHub Copilot app ready, and create your own copy of the Genius Todo repository.
duration: ~10 min
---

# Prerequisites and setup

Do this before the workshop starts, so you can spend the session building instead of installing.

## What you need

- [ ] **A GitHub account** — [sign up](https://github.com/signup) or use an existing account.
- [ ] **An active GitHub Copilot plan** — [Copilot Free or a paid plan](https://github.com/features/copilot/plans). If your organization provides Copilot, sign in with that account.
- [ ] **A computer running macOS, Windows or Linux.**
- [ ] **Node.js 20 or later** — the todo app and its tests run on Node. Check with `node --version`; install the LTS release from [nodejs.org](https://nodejs.org) if needed.
- [ ] **Git** — check with `git --version`; install from [git-scm.com](https://git-scm.com) if it's missing.

> [!IMPORTANT]
> **Copilot Business or Enterprise:** your administrator must enable the **GitHub Copilot app** (and **Copilot CLI**) policies before agent sessions will work. Ask them before the workshop.

> [!NOTE]
> **Copilot Free** works for almost everything here. It does not include [Copilot code review](https://docs.github.com/copilot/concepts/agents/code-review) on pull requests; where a lab asks for a Copilot review, review the changes yourself instead.

## Install the GitHub Copilot app

1. Download and install the app from [gh.io/app](https://gh.io/app).
2. Open it and select **Sign in to GitHub**, then authenticate in the browser.
3. Choose a theme and select **Finish**.

## Create your copy of the repository

The labs use a small React todo app called **Genius Todo**. You'll file issues and open pull requests against it, so you need your own copy.

1. Open [binarytrails-ai/ai-genius-copilot-app](https://github.com/binarytrails-ai/ai-genius-copilot-app) and select **Use this template** → **Create a new repository**.
2. Tick **Include all branches** — Lab 2 has a ready-made starting point on the `lab-02-start` branch.
3. Choose your account as the owner, name it `genius-todo`, make it **Public**, and select **Create repository**.

> [!TIP]
> Use **Use this template**, not **Fork**: issues are turned off on forks by default, and the labs rely on issues.

## Open the repository in the app

1. In the app sidebar, select **+** next to **Sessions** and choose **Clone repository**.
2. Pick your `genius-todo` repository and a folder to clone it into.
3. The project now appears under **Projects** in the sidebar.

## Choose a model

Below the prompt box, open the model picker and choose **Auto** to let Copilot pick a model for each task, or any model your plan offers. Model availability depends on your plan and your organization's policy.

## Check that everything works

From **New**, choose **Chat** and send:

```text
In two sentences, what is the difference between a chat and a session in the GitHub Copilot app?
```

A chat isn't tied to a repository and can't edit files; that's what sessions are for, starting in Lab 1.

## Ready?

- [ ] Signed in to the GitHub Copilot app
- [ ] `genius-todo` created from the template, with all branches
- [ ] Repository cloned and visible under **Projects**
- [ ] `node --version` shows 20 or later

Continue to [Lab 1](./lab-01.md).
