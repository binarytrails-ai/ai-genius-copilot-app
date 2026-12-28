# Lab 2 — Work with Project Context

In this lab, you'll use **Projects** in the GitHub Copilot app to organise customer documents, analyse requirements, and turn discussions into actionable GitHub issues for **Zava Brew**.

> [!NOTE]
> Projects are in public preview, so some names and buttons may differ slightly from these instructions.

You'll work with documents provided by Maria, the café owner, to understand what the business needs, identify conflicting requirements, and create a project brief. You'll then use a meeting transcript to create GitHub issues for a new loyalty program.

Maria has shared the following documents:

| Document | Contents |
|---|---|
| `owner-email.md` | Maria's goals and expectations for the kiosk |
| `meeting-notes.md` | Notes from a discussion with Maria and other stakeholders |
| `menu-draft.csv` | Draft menu with drink sizes, prices, and extras |
| `TODO.txt` | Outstanding tasks and unanswered questions |
| `loyalty-meeting-transcript.md` | Follow-up discussion about the loyalty program |

## Learning objectives

By the end of this lab, you'll be able to:

1. Create a project and organise supporting documents in its Library.
2. Analyse customer requirements and verify findings against source documents.
3. Use a project skill to generate a structured project brief.
4. Create GitHub issues from customer discussions.

## Before you start

- Complete the [Setup Instructions](./01-setup.md), including creating the workshop issues.
- Open the **Actions** tab in your `zava-brew` fork on GitHub and enable workflows if prompted.
- If Zava Brew is still running from setup, stop it using `Ctrl+C` in the terminal.

## Explore Projects

**Projects** bring together related work, documents, and agent sessions in one place.

Unlike individual sessions that focus on specific tasks, projects provide shared context across activities. They can also span **multiple repositories** or support work that doesn't require a repository.

In this lab, you'll create a project connected to your `zava-brew` repository.

The right-hand panel includes three tabs:

| Tab | Purpose |
|---|---|
| **Overview** | Track project activity, including sessions that need your input |
| **Library** | Add supporting documents and access files created by Copilot |
| **Automations** | View and manage scheduled tasks |

## 2.1: Understand the requirements

Before implementing a feature, it's important to understand what the customer actually needs.

In this exercise, you'll use Copilot to compare an existing GitHub issue with the customer documents and the application's current implementation.

### Create the project

First, add the customer documents to a new project.

1. Download the [zava-cafe-documents](https://github.com/binarytrails-ai/ai-genius-artifacts/archive/refs/heads/main.zip) as a ZIP file. You can also [browse them on GitHub](https://github.com/binarytrails-ai/ai-genius-artifacts/tree/main/zava-cafe-documents).
2. Extract the ZIP. The documents are in the `zava-cafe-documents` folder inside it.
3. In the Copilot app sidebar, select **+** next to **Projects**.
4. Under **Which repositories should this Project use?**, add your `zava-brew` fork.
5. Open the **Library** tab in the right-hand panel.
6. Select **Add** → **Add folder…** and choose the `zava-cafe-documents` folder.

### Analyse the customer requirements

Your repository contains an issue called **Choose your milk**, which specifies that all milk options should be available at no additional cost.

But does this match what Maria requested?

Let's use Copilot to compare the issue, customer documents, and existing implementation.

1. Enter the following prompt in the project's conversation, but don't send it yet:

   ```text
   Compare the "Choose your milk" issue with the customer documents
   in this project's Library.

   1. Summarise what the issue requires.
   2. Compare those requirements with the customer documents.
   3. Examine the source code to understand what the kiosk
      currently implements.

   Identify any differences between the issue, customer
   requirements, and current implementation.

   For each finding, quote the relevant source. If something
   isn't specified, clearly say so.

   Don't modify any code, documents, or issues.
   ```

2. Add the relevant references to the end of your prompt:
   - Type `#` and select the **Choose your milk** issue.
   - Type `@` and select `owner-email.md`.
   - Repeat for `meeting-notes.md`, `menu-draft.csv`, and `TODO.txt`.

3. Send the prompt.

4. Review Copilot's findings and compare them with the following information:

   | Milk | What the documents say |
   |---|---|
   | Oat | Additional charge of 50c or 60c, depending on the source |
   | Soy | Additional charge of 60c |

   The GitHub issue specifies that all milk options are free, but the customer documents indicate additional charges for some alternatives. The documents also disagree on the price of oat milk.

5. Open the referenced documents in the **Library** and verify that Copilot has quoted it correctly. You can next create a new issue to address the changes needed for the milk requirements.

## 2.2: Create a project brief

Now that you've explored the customer documents, let's bring the information together into a structured project brief.

Your repository includes a `project-brief` skill that defines how Copilot should analyse customer documents and organise the findings.

You'll use this skill to create a brief that captures the requirements, decisions, and questions that still need clarification.

1. Open `.github/skills/project-brief/SKILL.md` in your repository and review its instructions and template.

2. In the same project conversation, enter:

   ```text
   Use the /project-brief skill to create a brief for the
   Zava Brew kiosk from the customer documents in this
   project's Library.
   ```

3. Open `project-brief.md` from the **Library**. Files created by Copilot appear under **All Files** → **Agent**.

   If the file isn't there, ask Copilot to save the brief as `project-brief.md` in the project's Library.

## 2.3: Create issues for the loyalty program

The project brief identifies unanswered questions about the loyalty program.

Maria and the team have since discussed the loyalty program in a follow-up meeting. The transcript contains new requirements, decisions, and questions that still need to be resolved.

In this exercise, you'll use Copilot to turn that discussion into actionable GitHub issues.

### Create the issues

1. Below the project's prompt box, open the mode menu and set **Tool permissions** to **Always Ask**. Copilot will then ask for your approval before it creates each issue.
   
2. Enter the following prompt, but don't send it yet:

   ```text
   Draft GitHub issues for the loyalty program in my zava-brew
   fork, based on loyalty-meeting-transcript.md.

   1. List the requirements agreed in the transcript. If a
      decision changes during the meeting, use the final one.
   2. Examine the source code to find what needs to change.
   3. Check the existing issues to avoid duplicates.
   4. Split the work into small issues that can each be built
      and tested separately.

   For each issue:
   - Follow the repository's feature request template.
   - Quote the transcript, with its timestamp, for each
     requirement.
   - Write acceptance criteria that can be tested.
   - Add an "Open questions for the café" section for anything
     undecided. Don't choose an answer or make assumptions.

   Exclude changes to the barista screen.

   Show me the drafts in the order they should be built so I can
   review them. Don't create any issues yet.

   Don't modify any code.
   ```

3. At the end of the prompt, type `@` and select `loyalty-meeting-transcript.md`.
   
4. Send the prompt.
   
5. Review the draft issues against the transcript. Your issues may be split differently, but they should reflect the following:

   | Topic | What the transcript says | Timestamp |
   |---|---|---|
   | Reward | Collect eight stamps, then the next drink is free | 00:43 |
   | Stamps | One stamp per drink, regardless of size or type | 01:03 |
   | Privacy | Show only the last three digits of the mobile number | 01:57–02:10 |
   | Using the reward | **Open question:** is it applied automatically, or does the customer choose when to use it? | 02:25–02:48 |
   | Eligible drinks | **Open question:** can the free coffee be any drink? | 02:42–02:48 |

6. If Copilot has missed a requirement or answered an open question itself, ask it to revise the drafts.
   
7. Once you're satisfied, send the following prompt:

   ```text
   Create these issues in my zava-brew fork, in the order shown.
   Under Dependencies, replace each issue title with its issue
   number.
   ```

8. Open **Issues** in the sidebar and confirm that the issues were created.

> [!TIP]
> Copilot uses tools to work with services such as GitHub. To connect other systems, such as Jira or Confluence, add their **MCP servers** under **Customize**.

## Go further

- **Correct the milk requirements:** Draft an issue for the milk pricing discrepancies and list the conflicting prices as open questions.
- **Build the loyalty program:** Start a session from the issue for earning stamps and use **Plan** mode to agree on the approach.
- **Adapt the skill:** Change the `project-brief` template to suit your team and test it.

## Learn more

- [Working with projects](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-projects)
- [Customizing the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app)
- [About agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
