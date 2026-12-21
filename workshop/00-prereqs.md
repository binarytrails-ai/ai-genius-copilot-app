# Setup Instructions

## Prerequisites

- **GitHub account**: Use an existing account or [sign up](https://github.com/signup).
- **GitHub Copilot access**: Use [Copilot Free, a paid plan](https://github.com/features/copilot/plans), or access provided by your organisation.
- **GitHub CLI (`gh`)**: Install it from [cli.github.com](https://cli.github.com). Run `gh --version` to verify the installation.
- **GitHub Copilot app**: [Download the app](https://github.com/features/ai/github-app) and install it for Windows, macOS, or Linux.
- **Git**: Install Git from [git-scm.com](https://git-scm.com/downloads) if it's not already installed. Run `git --version` to verify the installation.
- **Node.js 24 or later**: Install it from [nodejs.org](https://nodejs.org). Run `node --version` to verify the installation.
- **Visual Studio Code**: [Download VS Code](https://code.visualstudio.com/download) for Windows, macOS, or Linux. In the labs, GitHub Copilot App makes the code changes for you. But you still need VS Code to view and edit the code manually if needed. 
- **Aspire CLI (optional)**: [Aspire](https://aspire.dev) is a code-first tool for running, debugging and deploying apps made of several services.Install it with `npm install -g @microsoft/aspire-cli`. Run `aspire --version` to verify the installation.

## Sign In to the GitHub Copilot App

1. Open the GitHub Copilot app you installed and select **Sign in to GitHub**.
2. Sign in with your GitHub account in the browser, then return to the app.
3. If the app asks you to connect repositories, skip that step for now. You'll add your own copy of the repository later.
4. Select **Finish** to complete the setup.

## Sign In to the GitHub CLI

Sign in to the GitHub CLI with the same GitHub account you use in the Copilot app.

1. Open a terminal: **Terminal** on macOS or Linux, or **PowerShell** on Windows.
2. Run this command and follow the prompts to sign in with your browser:

   ```bash
   gh auth login
   ```

3. Back in the terminal, check that you're signed in to the right account:

   ```bash
   gh auth status
   ```

   It should show **Logged in to github.com** with your GitHub username. If it shows a different account, run `gh auth logout`, then `gh auth login` again.

## Fork the Repository

1. Open [binarytrails-ai/ai-genius-copilot-app](https://github.com/binarytrails-ai/ai-genius-copilot-app) and select **Fork**.
2. Choose your GitHub account as the owner and enter `zava-brew` as the repository name.
3. Clear **Copy the `main` branch only** option. You will copy all branches from the original repository.
4. Select **Create fork** to create your copy of the repository on your GitHub account.

## Open Your Repository in the Copilot App

1. In the Copilot app sidebar, select **+** next to **Sessions**, then choose **Add GitHub repository**.

   ![The New menu next to Sessions, with Add GitHub repository highlighted](../docs/assets/setup/06-add-github-repository.png)

2. Search for `zava-brew` and select your fork, the one that starts with your GitHub username.

   ![The repository search with your-username/zava-brew selected](../docs/assets/setup/07-pick-repository.png)

3. The app starts a new session for the repository. Confirm that `zava-brew` now appears in the sidebar.

## Ask Copilot About Your Repository

Use the `zava-brew` session the app just started to check that Copilot can read your repository.

1. In the sidebar, select the `zava-brew` session if it isn't already open.
2. Below the prompt box, open the model picker and choose **Auto** to let Copilot pick a model for each task, or any model your plan offers. Model availability depends on your plan and your organisation's policy.
3. Send this message:

   ```text
    Summarise what the application does and its main features.
   ```

4. Confirm that Copilot responds with the summary of the repository.

   ![The zava-brew session in the Copilot app with the test message and Copilot's two-sentence description of the repository](../docs/assets/setup/08-test-chat.png)

## Running Zava Brew Application

1. Open a terminal in your repository. In the Copilot app, open your `zava-brew` session, then select **+** **Terminal**.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start Zava Brew:

   ```bash
   npm run dev
   ```

   This starts the API on port 3000 and the kiosk on port 5173.

4. Open <http://localhost:5173> in your browser to see the **Kiosk**. If port 5173 is busy, the kiosk starts on the next free port, so use the `Local:` address shown in the terminal.
5. Press `Ctrl+C` in the terminal to stop the app.

### Run with Aspire (optional)

If you installed the [Aspire CLI](#prerequisites), you can start Zava Brew with Aspire instead of `npm run dev`.

1. In the same terminal, after `npm install`, run:

   ```bash
   npm run aspire:start
   ```

2. Open the dashboard link shown in the terminal. The **Resources** page lists the API (`api`) and the kiosk (`web`). Select the URL next to `web` to open the kiosk.
3. Press `Ctrl+C` in the terminal to stop the app.

The SQLite web viewer in the dashboard runs in a container, so it needs Docker or Podman.

## Create the Workshop Issues

The labs start from GitHub issues. A workflow in your fork creates them for you. GitHub turns off Issues and Actions on new forks, so switch both on first.

1. **Turn on Issues.** On your `zava-brew` fork on GitHub, open **Settings**. Under **Features**, select **Issues**.
2. **Turn on Actions.** Open the **Actions** tab. Where GitHub says workflows aren't being run on this forked repository, select **I understand my workflows, go ahead and enable them**.
3. **Run the workflow.** In the list of workflows on the left, select **Create workshop issues**. Select **Run workflow**, leave the branch as `main`, then select **Run workflow** again.
4. Wait for the run to finish with a green tick, then open the **Issues** tab and check that the workshop issues are there.

You can run the workflow again at any time. It skips issues that already exist, so you won't get duplicates.

## Troubleshooting

- **I can't sign in.** Check that you're using the account with a Copilot plan. For Copilot Business or Enterprise, ask your administrator whether the **GitHub Copilot app** policy is enabled. If your organisation uses a `*.ghe.com` address, choose **Sign in to GitHub Enterprise Cloud**.
- **I can't find `zava-brew` in the app.** Check that you're signed in with the account that owns the repository. If you've already cloned it, use **Open local folder**.
- **There's no `lab-02-start` branch.** **Copy the `main` branch only** was still selected when you forked. Delete your fork (**Settings** → **Delete this repository**), then fork again with that box cleared.
- **There's no Run workflow button.** Actions aren't enabled on your fork yet. Open the **Actions** tab and select **I understand my workflows, go ahead and enable them**.

## Ready?

- Signed in to the GitHub Copilot app
- `gh auth status` shows the same GitHub account
- `zava-brew` forked to your account, with all branches
- `zava-brew` visible in the Copilot app's sidebar
- A test message in the `zava-brew` session that Copilot answered
- Zava Brew running on your computer with `npm run dev`
- Workshop issues created in your fork

Continue to [Lab 1](./lab-01.md).
