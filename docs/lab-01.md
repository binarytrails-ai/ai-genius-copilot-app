# Lab 1 — Explore the GitHub Copilot App

In this lab, you'll explore the GitHub Copilot app using **Zava Brew**, a self-service coffee ordering application.

You'll implement and review the following feature requests while exploring how Copilot supports different stages of the development lifecycle.

| Feature | Description |
|---|---|
| **Menu search** | Find a drink by name across all menu categories, without knowing which tab it's on |
| [Choose your milk](https://github.com/binarytrails-ai/ai-genius-copilot-app/blob/main/.github/workshop-issues/01-choose-your-milk.md) | Pick a milk for each coffee in the cart, and save the choice with the order |
| [Page not found screen](https://github.com/binarytrails-ai/ai-genius-copilot-app/blob/main/.github/workshop-issues/08-page-not-found.md) | Show a friendly screen for addresses the app doesn't recognise, built in a cloud session |

## Learning objectives

By the end of this lab, you'll be able to:

1. Explore the GitHub Copilot app and its key capabilities.
2. Implement a feature using an agent session.
3. Use Plan mode to review and refine an implementation approach.
4. Review, test and refine agent-generated changes.
5. Create and merge pull requests using Agent Merge.
6. Choose between running a session on your computer and in the cloud.

## Before you start

- Complete the [Setup Instructions](./01-setup.md), including creating the workshop issues.
- Open the **Actions** tab in your `ai-genius-copilot-app` fork on GitHub and enable workflows if prompted.
- If Zava Brew is still running from setup, stop it using `Ctrl+C` in the terminal.

---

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

![The GitHub Copilot app, with the sidebar on the left and the prompt box in the main window](../docs/assets/lab-01/01-app-overview.png)

### Session controls

When working with an agent session, you can configure how Copilot approaches the task.

- **Mode** determines how the agent works:
  - **Interactive:** Collaborate with the agent throughout implementation.
  - **Plan:** Generate and refine a plan before making changes.
  - **Autopilot:** Allow the agent to work through the task independently.
- **Tool permissions** determine when approval is required:
  - **Always Ask:** Require approval for each action.
  - **Assisted:** Automatically approve actions judged to be safe, and ask about the rest.
  - **Approve all:** Automatically approve all actions.
- **Model** sets which AI model the session uses.
- **Prompt box** shortcuts add context or run commands:
  - `#` to reference an issue.
  - `@` to reference a file.
  - `/` to access available commands.

![The prompt box with the mode menu open, showing the modes and tool permissions](../docs/assets/lab-01/02-session-controls.png)

---

## 1.1 — Implement menu search

### Start the session

1. In the sidebar, select **+** next to **Sessions** and start a new session in the `ai-genius-copilot-app` fork you added during setup.
2. Below the prompt box, select **Computer** as the place to run the session. Then open the **Worktree** menu, turn on **New worktree** and set **Branch** to `main`. If the app asks you to review the repository's configuration, accept it.

   ![The Worktree menu below the prompt box, with New worktree turned on and Branch set to main](../docs/assets/lab-01/06-worktree.png)

> [!TIP]
> A **Git worktree** provides an isolated working directory and branch for each session. This allows multiple agents to work on the same repository without interfering with each other's changes.

3. Open the mode menu and select **Interactive**. In the same menu, set **Tool permissions** to **Assisted**. Assisted automatically approves actions it judges to be safe and asks you about the rest, so you stay in control without approving every step.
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
2. If you identify an issue, provide feedback in the session and ask Copilot to address it.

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

### Create and merge the pull request

1. Open the **Run** menu and select **Stop** to stop the application.
2. Select **Create PR**.
3. Confirm that the base repository is **your fork**, not the original repository.
4. Review the pull request title, description and changes.
5. Wait for the **CI** workflow to complete. It runs the type check, automated tests and application build.
6. If any checks fail, return to the session and ask Copilot to resolve them.
7. Once the checks pass, merge the pull request into your fork.

For the next feature, you'll explore how **Agent Merge** can automate parts of this process.

---

## 1.2 — Plan and build the milk feature

The milk selection feature involves changes across the cart, shared types, API and database. In this exercise, you'll use **Plan** mode to review the implementation approach before proceeding with development.

**Plan mode** allows Copilot to analyse requirements and propose an implementation approach before making code changes. It's particularly useful for features involving multiple components or complex requirements.

### Create the plan

1. In the sidebar, open **Issues**.
2. Select **Choose your milk**.
3. Select **New session** from the top menu. You can also right-click the issue and choose **New session**.  The issue will be attached to the new session. 
4. Below the prompt box, open the **Worktree** menu, turn on **New worktree** and set **Branch** to `main`.
5. Set the mode to **Plan**.
6. Enter the following prompt, replacing any text the app has already filled in:

   ```text
   Explore how the cart and order processing currently work, then propose a plan for this issue.

   Include:
   - Your recommended approach and the sequence of changes.
   - The components and files that need to change.
   - How the milk selection flows from the cart through the API to the saved order and confirmation.
   - Any assumptions, risks or questions that need clarification.
   ```

### Review and refine the plan

1. Review the proposed plan.
2. Provide feedback to clarify or improve the proposed approach. For example:

```text
Add a small milk carton icon beside the milk choice in the cart.
```

3. Review the updated plan and confirm that your feedback has been incorporated.

> [!TIP]
> Use `/rubber-duck` to request a second opinion on the plan. It asks a different model to critique the approach.

### Build the feature

Once you're satisfied with the plan, approve it and proceed with implementation.

![The Review plan options, with Approve and implement this plan selected](../docs/assets/lab-01/05-review-plan.png)

### Review the changes

Once Copilot completes the implementation, open **Changes** to review the code.

1. Examine the changes and confirm they align with the feature requirements.
2. If you identify an issue, provide feedback in the session and ask Copilot to address it.

### Test the application

Select **Run** to open the application in the browser canvas, then test the following scenarios:

| Action | Expected result |
|---|---|
| Add a Flat White | Its cart line offers a milk choice, with full cream selected |
| Change the milk to oat | The total stays the same |
| Add a Long Black | Its cart line has no milk choice |
| Place the order | The confirmation shows oat milk for the Flat White |

### Refine the user interface

Use **Pick & Polish** to provide feedback directly on the milk selection interface.

1. In the browser canvas, select **Pick & Polish**, then select the milk choice on a cart line.

   ![The kiosk in the browser canvas, with Pick & Polish at the top right and a milk choice on the Flat White cart line](../docs/assets/lab-01/03-pick-and-polish.png)

2. Enter:

   ```text
   Make the selected milk easier to see at a glance, and make each option easy to tap on a touch screen.
   ```

   ![The prompt box, with the selected milk choice attached above the prompt text](../docs/assets/lab-01/07-pick-and-polish-prompt.png)

3. Check the result in the browser.
4. Open **Changes** to examine the updated code. If the milk choice already does this well, ask for another refinement based on your review.

> [!TIP]
> With **Pick & Polish**, selecting an element adds it to your prompt as context, so you don't have to describe where it is on the page. You can also drag to capture a region of the screen.

### Create and merge the pull request with Agent Merge

1. Open the **Run** menu and select **Stop** to stop the application.
2. Select **Create PR**, unless Copilot has already created the pull request. Confirm that the base repository is **your fork** and that the description includes `Closes #<issue-number>`. If that line is missing, add it so that merging closes the issue.
3. Review the pull request and confirm that the changes are ready for merging.
4. Open **Agent Merge** and configure the actions it can perform, including fixing failed checks, addressing review comments, resolving conflicts and merging the pull request. 

   If **Agent Merge** isn't available in your plan, skip steps 4 and 5 and merge the pull request yourself once the checks pass.

   ![The menu next to Create PR, with Agent merge as the first option](../docs/assets/lab-01/04-agent-merge.png)

5. Enable **Agent Merge** and monitor its progress in the session.
6. Once the pull request is merged, confirm that all required checks passed and the **Choose your milk** issue is closed.

---

## 1.3 — Run a session in the cloud

So far, you've run both sessions on your computer. GitHub Copilot can also run sessions in the cloud, using an isolated Linux environment hosted by GitHub. You can still monitor and steer these sessions from the Copilot app, but they don't use your computer's resources and can continue working even when the app is closed.

In this exercise, you'll assign an issue to a cloud session, guide Copilot as it works, and check its progress after reconnecting.

> [!IMPORTANT]
> Cloud sessions depend on your GitHub Copilot plan and your organisation's policies, and may incur additional charges. If the **Cloud** option isn't available, skip to the next section.

### Start a cloud session

1. In the sidebar, select **+** next to **Sessions** and start a new session in your `ai-genius-copilot-app` fork.
2. Below the prompt box, select **Cloud** instead of **Computer**, and confirm that the branch is set to `main`. You cannot change where a session runs after it starts.
3. Set the mode to **Interactive** and **Tool permissions** to **Assisted**, so Copilot asks you when an action needs approval.
4. In the prompt box, type `Fix this issue:` followed by `#`. The `#` symbol references an issue, so Copilot can read its details without you describing the task again.
5. Start typing `page not found`, then select **Add a friendly page not found screen** from the list. Your prompt should look similar to this:

   ```text
   Fix this issue: #8 Add a friendly page not found screen
   ```

   The issue number may be different in your fork.

6. Send the message.

### Follow the cloud session

1. Find your cloud session in the sidebar, alongside the sessions running on your computer.
2. While Copilot is working, send the following message to refine the implementation:

   ```text
   Keep the message on the new screen short, and make the link back to the kiosk the most prominent thing on it.
   ```

3. Close the GitHub Copilot app, wait a minute or two, and reopen it.
4. Return to the cloud session and check its progress. Copilot can continue working while the app is closed, but it waits for you if it needs approval. Respond to any requests.
5. Wait for the session to finish before you continue.

### Review the changes

Once Copilot completes the implementation, open **Changes** to review the code.

1. Examine the changes and confirm they align with the feature requirements.
2. If you identify an issue, provide feedback in the session and ask Copilot to address it.

### Test the application

Select the **Run** button at the top right. The kiosk opens in the browser canvas when it's ready.

Add `/invalid` to the end of the kiosk's address, for example `http://localhost:5173/invalid`. The "page not found" screen should appear with a link back to the kiosk.

### Create and merge the pull request

Merge the pull request once all checks pass using the steps described earlier in this lab.

---

## Explore the agent harness

The **agent harness** is the environment that supports an agent's work through context, instructions, tools, permissions and feedback. The Zava Brew repository includes the following components:

| Component | Location | Purpose |
|---|---|---|
| **Repository instructions** | `.github/copilot-instructions.md` | Define project-specific coding conventions and development practices |
| **Skills** | `.github/skills/` | Provide task-specific guidance and workflows |
| **Custom agents** | `.github/agents/` | Define specialist agents with their own instructions and boundaries |
| **CI workflow** | `.github/workflows/ci.yml` | Automatically validate pull requests |
| **Cloud agent setup** | `.github/workflows/copilot-setup-steps.yml` | Prepare the environment for sessions that run on GitHub Actions |
| **Tool permissions** | Session controls | Control which agent actions require approval |

Explore how these influence Copilot's work:

1. Open `.github/copilot-instructions.md` and review the project-specific development guidelines.
2. Explore `.github/skills/` to see the available skills.
3. Identify instructions or skills relevant to the milk selection feature.
4. Explore `.github/agents/` to see the available custom agents and their instructions.

## Review session usage

The Copilot app provides visibility into your plan usage and the session's context consumption. Type these slash commands in the prompt box:

| Command | Purpose |
|---|---|
| `/usage` | Open usage and rate-limit details for your plan |
| `/context` | Show the current session's context usage details |
| `/chronicle cost-tips` | Show suggestions to reduce token usage and cost |

## Go further

- **Implement another issue:** Browse the issues in your `ai-genius-copilot-app` fork and pick one to work on.
- **Explore code review capabilities:** Use `/review` or `/security-review` to review changes in an agent session.

## Learn more

- [Working with agent sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
- [About cloud sandboxes](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/about-cloud-sandboxes)
- [Configure the environment for agents on GitHub Actions](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/customize-the-agent-environment)
- [Managing issues and pull requests](https://docs.github.com/en/copilot/how-tos/github-copilot-app/managing-issues-and-pull-requests)
- [Getting a second opinion](https://docs.github.com/en/copilot/concepts/agent-capabilities/choosing-and-delegating-agent-work/getting-a-second-opinion)
