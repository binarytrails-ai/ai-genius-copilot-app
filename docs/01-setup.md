# Setup Instructions

## Prerequisites

- **GitHub account**: Use an existing account or [sign up](https://github.com/signup).
- **Git**: Install [Git](https://git-scm.com/downloads) if it's not already installed. Run `git --version` to verify the installation.
- **GitHub Copilot access**: Use [Copilot Free, a paid plan](https://github.com/features/copilot/plans), or access provided by your organisation.
- **GitHub Copilot app**: Install [GitHub Copilot app](https://github.com/features/ai/github-app) for Windows, macOS, or Linux.
- **GitHub CLI (`gh`)**: Install [GitHub CLI](https://cli.github.com) and verify the installation with `gh --version`.
- **Node.js 24 or later**: Install [Node.js](https://nodejs.org) and verify the installation with `node --version`.
- **Visual Studio Code**: [Download VS Code](https://code.visualstudio.com/) to inspect, review, or manually edit code when needed. The GitHub Copilot app will handle code changes during the labs.

## Fork the Repository

1. Open [binarytrails-ai/ai-genius-copilot-app](https://github.com/binarytrails-ai/ai-genius-copilot-app) and select **Fork**.
2. Select your GitHub account as the owner and enter `zava-brew` as the repository name.
3. Uncheck **Copy the `main` branch only** to include all branches from the original repository.
4. Select **Create fork** to create a copy of the repository under your GitHub account.

## Sign In to the GitHub Copilot App

1. Open the GitHub Copilot app you installed and select **Sign in to GitHub**.
2. In the browser, sign in with the GitHub account that owns your fork, then return to the app.
3. If prompted to connect repositories, skip this step for now. You'll add your fork in the next section.
4. Select **Finish** to complete the setup.

## Open Your Repository in the Copilot App

1. In the Copilot app sidebar, select **+** next to **Sessions**, then choose **Add GitHub repository**.

   ![The New menu next to Sessions, with Add GitHub repository highlighted](../docs/assets/setup/06-add-github-repository.png)

2. Search for `zava-brew` and select your fork, the one that starts with your GitHub username.

   ![The repository search with your-username/zava-brew selected](../docs/assets/setup/07-pick-repository.png)

3. The app starts a new session for the repository. Confirm that `zava-brew` now appears in the sidebar.

## Sign In to the GitHub CLI

Sign in to the GitHub CLI using the same GitHub account you used in the Copilot app.

1. In the Copilot app, open your `zava-brew` session and press ``Ctrl+` `` to open a new terminal. Alternatively, expand the sidebar and select **+** → **Terminal**.

2. Run the following command and follow the prompts to sign in through your browser:

   ```bash
   gh auth login
   ```

3. Verify that you're signed in to the correct account:

   ```bash
   gh auth status
   ```

   You should see **Logged in to github.com** along with your GitHub username.

## Ask Copilot About Your Repository

Before making any changes, let's take a quick look at how Zava Brew is organised. The repository has the following structure:

```
zava-brew/
├── src/
│   ├── client/    React kiosk (/) and barista board (/board)
│   ├── api/       Hono API and SQLite database
│   └── shared/    Types, cart and pricing logic shared by the client and API
├── e2e/           Playwright tests
├── docs/          Workshop guide
└── .github/       Copilot instructions, skills, and workflows
```

Let's use Copilot to explore the codebase and understand how the different parts work together.

1. Open the `zava-brew` session in the sidebar.
2. In the model picker below the prompt box, select **Copilot Fusion** or another available model. Model availability depends on your plan and your organisation's policies.
3. Send the following prompt:

   ```text
   Explore this repository and explain:

   1. What the application does and its main features.
   2. How the project is organised.
   3. How an order flows from the kiosk to the database.

   Keep it concise and don't modify any files.
   ``` 
4. Review Copilot's response. Feel free to ask follow-up questions about any part of the application you'd like to understand better.

## Run the Zava Brew App

1. Open a terminal in your repository. In the Copilot app, open your `zava-brew` session and press ``Ctrl+` ``. Alternatively, expand the sidebar and select **+** → **Terminal**.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start Zava Brew:

   ```bash
   npm run dev
   ```

   This starts the API on port 3000 and the kiosk on port 5173.

4. Open <http://localhost:5173> in your browser to view the **Kiosk**.

   If port 5173 is already in use, the kiosk will start on the next available port. Use the `Local:` address displayed in the terminal.

   Press `Ctrl+C` in the terminal to stop the application.

5. You can also start the app using the **Run** (play) button at the top right of a session in the Copilot app. Press `Stop` to stop the application.

Prefer to use Aspire? See [Run Zava Brew with Aspire (Optional)](./02-run-with-aspire.md).

## Create the Workshop Issues

The labs use GitHub issues as starting points for development tasks. A setup script creates these issues in your fork. Make sure you're signed in to the GitHub CLI using the account that owns your fork.

1. In the terminal, go to your `zava-brew` folder and do a dry run. It lists what the script will create, without changing anything:

   ```bash
   node .github/scripts/setup-workshop.cjs --dry-run
   ```

2. Run the script to create the workshop issues:

   ```bash
   node .github/scripts/setup-workshop.cjs --yes
   ```

3. Open the **Issues** tab in your GitHub repository and verify that the workshop issues have been created.

> [!NOTE]
> You can safely run the script again. It enables GitHub Issues if needed and skips issues that already exist, preventing duplicates.

## Troubleshooting

- **Can't sign in?** Make sure you're using a GitHub account with Copilot access. For Copilot Business or Enterprise, check with your administrator that the **GitHub Copilot app** is enabled. If your organisation uses a `*.ghe.com` address, select **Sign in to GitHub Enterprise Cloud**.
- **Can't find `zava-brew` in the app?** Verify that you're signed in with the GitHub account that owns your fork. If you've already cloned the repository, use **Open folder**.
- **The setup script won't modify the repository?** The script only makes changes to a fork you own. Check the `Repository:` line and make sure it points to your fork.

## All Set?

Before starting the labs, make sure you've completed the following:

- Forked `zava-brew` to your account, including all branches.
- Signed in to the GitHub Copilot app.
- Opened `zava-brew` in the Copilot app.
- Verified that `gh auth status` shows the correct GitHub account.
- Confirmed that Copilot can read and explain your repository.
- Successfully started Zava Brew locally.
- Created the workshop issues in your fork.
