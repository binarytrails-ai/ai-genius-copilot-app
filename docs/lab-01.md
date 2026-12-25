---
summary: Explore the GitHub Copilot app through a practical development workflow, from planning and implementing features to reviewing changes and merging a pull request.
---

# Lab 1 — Explore the GitHub Copilot App

In this lab, you'll explore the GitHub Copilot app using **Zava Brew**, a self-service coffee ordering application.

You'll implement and review the following feature requests while exploring how Copilot supports different stages of the development lifecycle.

| Feature | Description |
|---|---|
| **Menu search** | Find a drink by name across all menu categories, without knowing which tab it's on |
| [Choose your milk](https://github.com/binarytrails-ai/ai-genius-copilot-app/blob/main/.github/workshop-issues/02-choose-your-milk.md) | Pick a milk for each coffee in the cart, and save the choice with the order |

## Learning objectives

By the end of this lab, you'll be able to:

1. Explore the GitHub Copilot app and its key capabilities.
2. Implement a feature using an agent session.
3. Use Plan mode to review and refine an implementation approach.
4. Review, test and refine agent-generated changes, including directly in the browser.
5. Create and merge pull requests, both manually and using Agent Merge.

This lab focuses on the **customer kiosk** application.

## Before you start

- Complete the [Setup Instructions](./01-setup.md), including creating the workshop issues.
- Open the **Actions** tab in your `zava-brew` fork on GitHub and enable workflows if prompted.
- If Zava Brew is still running from setup, stop it using `Ctrl+C` in the terminal.

## Explore the Copilot app

Before starting the exercises, take a few minutes to familiarise yourself with the app.

| Area | Purpose |
|---|---|
| **Projects** | Organise work around a shared goal and supporting documents |
| **Sessions** | Work with coding agents in a repository |
| **Chats** | Ask questions outside a repository-specific session |
| **Issues / Pull requests** | Access issues and pull requests across repositories |
| **Automations** | Configure agent tasks that run on a schedule or on demand |
| **Customize** | Manage skills, MCP servers and other extensions |

### Session controls

When working with an agent session, you can configure how Copilot approaches the task.

- **Mode** determines how the agent works:
  - **Interactive:** Collaborate with the agent throughout implementation.
  - **Plan:** Generate and refine an implementation plan before making changes.
  - **Autopilot:** Allow the agent to work through the task independently.
- **Tool permissions** determine when approval is required
  - **Ask every time:** Require approval for each action.
  - **Assisted:** Require approval for certain actions.
  - **Approve all:** Automatically approve all actions.
- **Model** sets which AI model the session uses.
- **Prompt box** shortcuts add context or run commands:
  - `#` to reference an issue.
  - `@` to reference a file.
  - `/` to access available commands.

## 1.1 — Implement menu search

### Start the session

1. In the sidebar, select **+** next to **Sessions**, then choose your `zava-brew` repository.
2. Below the prompt box, select **New worktree** with `main` as the base branch. If the app asks you to review the repository's configuration, accept it. It installs the dependencies of the repository in each new worktree.

> [!TIP]
> A **Git worktree** provides an isolated working directory and branch for each session. This allows multiple agents to work on the same repository without interfering with each other's changes.

3. Open the mode menu and select **Interactive**. In the same menu, set **Tool permissions** to **Assisted**.
4. Enter the following prompt:

   ```text
   Add a search field above the menu so customers can find a drink by name across all categories.

   - Ignore case
   - Clearing the search brings back the category they were on
   - Show a friendly message when nothing matches
   - Use the menu the app already loads, and don't change the API

   Add tests and run the relevant checks.
   ```

Copilot will begin exploring the repository and implementing the requested changes. Respond if it asks for approval.

### Review the changes

Once Copilot completes the implementation, open **Changes** to review the code.

1. Examine the changes and confirm they align with the feature requirements.
2. Check that the implementation doesn't introduce unnecessary changes, particularly to the API.

If you identify an issue, provide feedback in the session and ask Copilot to address it.

### Test the application

Select the **Run** button at the top right. The kiosk opens in the browser canvas when it's ready.

> [!TIP]
> If **Run** says that `concurrently` is not recognized, the dependencies aren't installed yet. Open the session terminal with ``Ctrl+` ``, run `npm install`, then select **Run** again.

Perform the following checks:

| Action | Expected result |
|---|---|
| Search for `mocha` | Mocha appears in the results |
| Search for `LATTE` | Latte, Chai Latte and Iced Latte appear across categories |
| Search for `zzz` | A friendly message appears with an option to clear the search |
| Open **Tea & more**, search, then clear | The original **Tea & more** category is restored |
| Add a drink from the results and place an order | The order completes successfully |

### Create and merge the pull request

1. Open the **Run** menu and select **Stop** to stop the application.
2. Select **Create PR**.
3. Confirm that the base repository is **your fork**, not the original repository.
4. Review the pull request title, description and changes.
5. Wait for the **CI** workflow to complete. It runs the type check, automated tests and application build.
6. If any checks fail, return to the session and ask Copilot to resolve them.
7. Once the checks pass, merge the pull request into your fork.

For the next feature, you'll explore how **Agent Merge** can automate parts of this process.

### Explore repository instructions and skills

When implementing menu search, Copilot used more than the requirements provided in your prompt. Repository instructions, skills and development tools can provide additional context and guidance.

Together, these components form part of the **agent harness**, the environment that supports an agent's work through context, instructions, tools, permissions and feedback.

The Zava Brew repository includes the following components:

| Component | Location | Purpose |
|---|---|---|
| **Repository instructions** | `.github/copilot-instructions.md` | Define project-specific coding conventions and development practices |
| **Skills** | `.github/skills/` | Provide task-specific guidance and workflows |
| **Local checks** | `npm test`, `npm run typecheck`, `npm run test:e2e` | Validate changes during development |
| **CI workflow** | `.github/workflows/ci.yml` | Automatically validate pull requests |
| **Tool permissions** | Session controls | Control which agent actions require approval |

## 1.2 — Plan and build the milk feature

The milk feature changes the cart, shared types, API and database, so agree on an approach before any code is written.

### Create the plan

1. In the sidebar, open **Issues**.
2. Select **Choose your milk**.
3. Select **New session**. The issue is already attached.
4. Below the prompt box, select **New worktree** with `main` as the base branch.
5. Set the mode to **Plan**.

> [!TIP]
> In **Plan mode**, the agent researches the task and proposes an approach, then waits for your approval before it edits any files. It's most useful when a task has several components, unclear requirements or significant changes, because a plan is cheaper to correct than code.


6. Enter the following prompt, replacing any text the app has already filled in:

   ```text
   Plan this issue. List the files you'd change, how the database migration treats existing orders, and the tests you'd add. Ask me about anything unclear. Don't edit files.
   ```

### Review and refine the plan

Consider whether the plan addresses:

- How existing orders in the database will be handled.
- How the API should respond to an unsupported milk selection.
- How drinks that don't require milk, such as a Long Black, should behave.

Identify an area that needs clarification or improvement. For example, provide the following feedback:

```text
Keep it small: one milk per cart line, every milk free, full cream by default. Orders sent without a milk must still work. Update the plan.
```

Review the updated plan to see how Copilot incorporates your feedback.

> [!TIP]
> Use `/rubber-duck` to request a second opinion on the plan. It asks a different model to critique the approach.

### Build and test the feature

1. When you're happy with the plan, approve it so that Copilot starts building. If you're asked how to continue, choose **Interactive**.
2. When Copilot finishes, open **Changes** and compare the diff with the plan. Check that the database change is a **new** migration file, and that the tests cover the cart, the API and the kiosk.
3. Select **Run** to open the application in the browser canvas.

Perform the following checks:

| Action | Expected result |
|---|---|
| Add a Flat White | Its cart line offers a milk choice, with full cream selected |
| Change the milk to oat | The total stays the same |
| Add a Long Black | Its cart line has no milk choice |
| Place the order | The confirmation shows oat milk for the Flat White |

### Give feedback on the user interface

Now improve the feature by pointing at it in the running application.

1. In the browser canvas, select **Pick & Polish**, then select the milk choice on a cart line.
2. Enter:

   ```text
   Make the selected milk easier to see at a glance, and make each option easy to tap on a touch screen.
   ```

3. Check the result in the browser, then repeat the checks above.
4. Open **Changes** to examine the updated code.

If the milk choice already does this well, ask for another refinement based on your review.

> [!TIP]
> With **Pick & Polish**, selecting an element adds it to your prompt as context, so you don't have to describe where it is on the page. You can also drag to capture a region of the screen.

### Merge with Agent Merge

1. Select **Stop** in the **Run** menu, then ask Copilot to run the final checks:

   ```text
   Run the tests, type check and end-to-end tests one last time. Then tell me which acceptance criteria of the "Choose your milk" issue this branch meets. When I create the pull request, include "Closes #" with that issue's number in the description.
   ```

2. Select **Create PR**. As before, confirm that the base repository is **your fork**. Also check that the description includes `Closes #<issue-number>`, so that merging closes the issue.
3. Review the pull request now, because Agent Merge can merge it without asking you again.
4. Open the **Agent Merge** options and select what the agent may do: fix failing checks, address review comments, resolve conflicts and merge the pull request.
5. Turn on **Agent Merge** and follow its progress in the session. If it pauses for your approval, respond in the session.
6. When the pull request is merged, confirm that the **CI** workflow passed and that the **Choose your milk** issue is closed.

> [!TIP]
> With **Agent Merge**, the agent watches a pull request in the background, fixes what is blocking it and merges it as soon as GitHub allows. You turn it on for each pull request, and it turns itself off after the merge.

> [!IMPORTANT]
> GitHub only holds back a merge for checks that the repository marks as **required**, and a new fork has none. In your own projects, add branch protection rules before you rely on Agent Merge.

## Review session usage

The Copilot app provides visibility into model usage and context consumption.

Open the **usage control** next to **Send** to review:

- AI credits and tokens consumed by the session.
- Context window utilisation.

You can also use the following commands:

| Command | Purpose |
|---|---|
| `/usage` | View usage information and plan limits |
| `/context` | Inspect the session's context utilisation |
| `/chronicle cost-tips` | Get suggestions for reducing usage based on your workflow |

Some useful practices for managing usage include:

- Selecting an appropriate model for the task.
- Using Plan mode to clarify requirements before implementation.
- Starting separate sessions for distinct tasks.

## Success criteria

Before completing the lab, confirm that you have:

- [ ] Explored the main areas of the GitHub Copilot app.
- [ ] Implemented menu search without changing the API, and tested it in the browser.
- [ ] Merged the menu search pull request yourself after successful CI checks.
- [ ] Explored the instructions, skills and checks that guide Copilot in this repository.
- [ ] Refined the milk plan before any code was written.
- [ ] Built the milk feature and used Pick & Polish to refine its interface.
- [ ] Merged the milk pull request with Agent Merge.

## Go further (optional)

If you have additional time, explore one of the following activities.

For each task, open its issue, select **New session** and check that **New worktree** is selected.

### Explore Autopilot mode

Implement **Add a "Surprise me" button** using **Autopilot** mode.

Compare the experience with the **Interactive** mode used earlier.

### Extend CI validation

Implement **Run the Playwright tests in CI** to include end-to-end tests in the automated workflow.

### Explore code review capabilities

Use `/review` or `/security-review` (public preview) to examine changes in an agent session.

### Build on the milk feature

Implement **Ask whether the order is dine in or takeaway**. It modifies the same cart and order files as the milk feature, so start it after that pull request is merged.

## Learn more

- [Working with agent sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
- [Managing issues and pull requests](https://docs.github.com/en/copilot/how-tos/github-copilot-app/managing-issues-and-pull-requests)
- [Getting a second opinion](https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/getting-a-second-opinion)

## Next: Lab 2

In this lab, you explored how the GitHub Copilot app supports implementation, planning, testing and pull request workflows.

In [Lab 2](./lab-02.md), you'll build on this experience by introducing project documentation and customer requirements, and explore how Copilot can use that context to inform development decisions.
