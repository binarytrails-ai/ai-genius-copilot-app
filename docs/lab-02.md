---
summary: Use a project in the GitHub Copilot app to turn a client's scattered documents into a sourced brief and a set of actionable GitHub issues.
---

# Lab 2 — From Customer Requirements to GitHub Issues

In this lab, you'll use **Projects** in the GitHub Copilot app to organise and analyse customer requirements for **Zava Brew**.

You'll work with documents provided by Maria Costa, the café owner, to identify requirements and inconsistencies, and turn a meeting transcript into actionable GitHub issues. You'll also explore how projects provide shared context across development activities.

Maria has provided the following documents:

| Document | Contents |
|---|---|
| `owner-email.md` | What Maria wants from the kiosk, and why |
| `meeting-notes.md` | Notes from a catch-up with Maria, Josh (barista) and Tran (Maria's nephew) |
| `menu-draft.csv` | A draft menu with sizes, prices and extras |
| `TODO.txt` | Unfinished tasks and unanswered questions |
| `loyalty-meeting-transcript.md` | A recorded follow-up meeting about the loyalty program |

## What you'll accomplish

| Outcome | Description |
|---|---|
| **Project brief** | Consolidate requirements, decisions and open questions with source references |
| **Loyalty program** | Create feature requests from a meeting transcript |

## Learning objectives

By the end of this lab, you'll be able to:

1. Create a project and organise supporting documents using its Library.
2. Analyse customer requirements and verify information against source documents.
3. Create GitHub issues from customer requirements.

## Before you start

- Complete the [Setup Instructions](./01-setup.md).

> [!NOTE]
> Projects are in public preview, so names and buttons may differ slightly from these steps.

## Explore projects

**Projects** bring together related work, documents and agent sessions around a shared goal.

Unlike individual sessions, which focus on specific tasks, projects can coordinate activities across **multiple repositories** or work that doesn't require a repository.

In this lab, you'll create a project connected to your `zava-brew` repository.

The right-hand panel provides access to:

| Tab | Purpose |
|---|---|
| **Overview** | Track the project's work, including sessions that need your input |
| **Library** | Share supporting material with Copilot and find the files it creates |
| **Automations** | Review tasks that run on a schedule |

## 2.1 — Understand the requirements

In this exercise, you'll give Copilot access to Maria's documents and check a feature against what they say.

### Create the project

Start by making the customer documents available to the project.

1. Open the [customer documents repository](CUSTOMER_DOCUMENTS_REPO_URL) on GitHub.
2. Select **Code** → **Download ZIP**, then extract the files to a folder named `cafe-documents` on your computer.
3. In the Copilot app sidebar, select **+** next to **Projects**.
4. Under **Which repositories should this Project use?**, add your `zava-brew` fork.
5. In the right-hand panel, open **Library**.
6. Select **Add** → **Add folder…**, then choose the `cafe-documents` folder.

### Ask questions about the documents

The **Choose your milk** issue in your repository offers every milk at no additional cost. Use Copilot to check whether this matches the customer's documents, and verify its findings against the original sources.

1. Paste the following prompt into the project's prompt box, but don't send it yet:

   ```text
   Compare the "Choose your milk" issue with the documents in this project's Library.

   1. Identify what the issue requires.
   2. Compare those requirements with what the customer documents say.
   3. Check the source code to determine what the kiosk currently implements.

   Highlight any differences between the issue, customer requirements and implementation.

   Quote the source for each finding. If something isn't stated, say so.

   Don't change any code, documents or issues.
   ```

2. At the end of the prompt, add the sources as references:
   - Type `#` and select the **Choose your milk** issue.
   - Type `@` and select `owner-email.md`. Repeat for `meeting-notes.md`, `menu-draft.csv` and `TODO.txt`.
3. Send the prompt.

> [!TIP]
> References point Copilot to the most relevant files and issues. It can still use the source code in the project's repositories. If a file or issue doesn't appear in the suggestions, send the prompt without it. The prompt already names the issue and the Library.

4. Compare the response with the following findings:

   | Milk | What the documents say |
   |---|---|
   | Oat | Costs extra: 50c or 60c, depending on the source |
   | Soy | Costs 60c extra |
   | Almond | Maria thinks it costs extra, but no price is given |

5. Open at least one of the quoted files from the **Library** and confirm that the quote is accurate.

The **Choose your milk** issue specifies that all milk options are free, but the customer documents indicate additional charges for some alternatives. This demonstrates why requirements should be verified against their original sources.

## 2.2 — Create the project brief

The repository includes a `project-brief` skill that defines how customer documents should be analysed and organised into a structured brief.

You'll use this skill to consolidate the requirements while preserving source references and identifying unresolved questions.

1. Open `.github/skills/project-brief/SKILL.md` in your repository and review its rules and template.
2. In the project's conversation, enter:

   ```text
   Use the project-brief skill to create a project-brief.md for the Zava Brew customer kiosk using the documents in this project's Library.

   Include requirements, decisions, open questions and source references.

   Save the brief in the project's Library, not in the repository.
   ```

3. Open `project-brief.md` from the **Library** and confirm that conflicting information is listed as an open question, with its sources.

> [!TIP]
> If Copilot doesn't find the skill, add `SKILL.md` to the project's **Library** and ask Copilot to follow it.

## 2.3 — Create issues for the loyalty program

The project brief identifies the loyalty reward as an open question. The business team have since discussed the loyalty program in a follow-up meeting.

In this exercise, you'll analyse the meeting transcript and create GitHub issues that capture the agreed requirements, unresolved questions and dependencies.

### Create the issues

1. Below the project's prompt box, open the mode menu and set **Tool permissions** to **Always Ask**. Copilot now asks for your approval before it creates each issue.
2. Paste the following prompt into the same project conversation, but don't send it yet:

   ```text
   Create GitHub issues in my zava-brew repository from loyalty-meeting-transcript.md. Take the requirements from this file, and use the source code to identify what each issue needs to change. Follow the repository's feature request template.

   - Split the work into small issues that can be built and tested separately.
   - Give the transcript timestamp for each requirement. If someone changed their mind, use the final decision
   - List anything undecided under "Open questions for the café" in the issue it affects. Don't choose an answer
   - Note which issues depend on others
   - Leave out the barista screen

   Show me the drafts before you create anything. Don't write any code.
   ```

3. At the end of the prompt, type `@` and select `loyalty-meeting-transcript.md`, then send the prompt.
4. Review the drafts against the transcript. If anything is missing or has been assumed, ask Copilot to correct it.
5. Ask Copilot to create the issues. For each approval request, review the title and description before you approve it.
6. Open **Issues** in the sidebar and confirm that the issues were created.

> [!TIP]
> Copilot uses tools to work with services such as GitHub. If your team keeps its documents elsewhere, such as Jira or Confluence, you can connect other tools through **MCP servers** under **Customize**.

## Go further

If you have additional time, explore one of the following activities.

- **Correct the milk requirements:** Draft an issue to address milk pricing discrepancies, keeping conflicting prices as open questions.
- **Build the loyalty program:** Start a session from the issue for earning stamps and use **Plan** mode to agree on the approach before any code is written.
- **Adapt the skill:** Modify the `project-brief` template for your team's requirements and test it with another set of documents.

## Learn more

- [Working with projects](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-projects)
- [Customizing the GitHub Copilot app](https://docs.github.com/en/copilot/how-tos/github-copilot-app/customize-github-copilot-app)
- [About agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
