# Lab 2 — Work with Project Context

In this lab, you'll use **Projects** in the GitHub Copilot app to take a feature from customer documents to working code.

Maria, the owner of the **Zava Brew** café, wants to replace her paper loyalty cards. You'll turn her emails, notes and a meeting transcript into a clear brief, then use it to build the first part of a loyalty program.

> [!NOTE]
> Projects are in public preview, so some names and buttons may differ slightly from these instructions.

## Learning objectives

By the end of this lab, you'll be able to:

1. Create a structured brief from unstructured customer documents like emails, notes and transcripts.
2. Give each project a focused goal so you can keep related tasks and results together.
3. Track and steer a session, then review, test and merge its work.

## Before you start

- Complete the [Setup Instructions](./01-setup.md).
- Open the **Actions** tab in your `ai-genius-copilot-app` fork on GitHub and enable workflows if prompted.
- If Zava Brew is still running, stop it using `Ctrl+C` in the terminal.

---

## Explore Projects

**Projects** keep the context, sessions and results for one goal together, and you can return to them later. A single session focuses on one task, while a project can coordinate several. A project can use one repository, several or none.

The right-hand panel has the following tabs:

| Tab | Purpose |
|---|---|
| **Overview** | Follow the project's sessions and see which ones need your input |
| **Library** | Keep the documents you add (**User**) and the files Copilot creates (**Agent**) |
| **Automations** | View and manage recurring tasks, including pausing, rescheduling or deleting them |

---

## 2.1 — Turn the documents into a brief

Maria's documents are informal, and they disagree in places. Before you build anything, you'll have Copilot turn them into one structured brief.

### Create the project

1. Download the [zava-cafe-documents](https://github.com/binarytrails-ai/ai-genius-artifacts/archive/refs/heads/main.zip) as a ZIP file. You can also [browse them on GitHub](https://github.com/binarytrails-ai/ai-genius-artifacts/tree/main/zava-cafe-documents).
2. Extract the ZIP. The documents are in the `zava-cafe-documents` folder inside it.
3. In the Copilot app sidebar, select **+** next to **Projects**.
4. Select **Work with repositories**. Select your `ai-genius-copilot-app` fork, then select **Continue**.

   ![The new project screen, with Work with repositories chosen and the ai-genius-copilot-app fork selected](../docs/assets/lab-02/03-add-project.png)

5. When the project opens, select the **Library** tab in the right-hand panel.
6. Select **+** → **Add folder** and choose the `zava-cafe-documents` folder.

   ![The + menu in the Library, with Add folder highlighted](../docs/assets/lab-02/04-add-folder.png)

   Your Library now contains Maria's documents:

   ![The zava-cafe-documents folder open in the project, listing Maria's four documents](../docs/assets/lab-02/05-library-documents.png)

| Document | Contents |
|---|---|
| `owner-email.md` | Maria's goals and expectations for the kiosk |
| `meeting-notes.md` | Notes from a discussion with Maria and other stakeholders |
| `loyalty-meeting-transcript.md` | Follow-up discussion about the loyalty program |
| `cafe-feedback.md` | Problems noticed during the kiosk trial |

### Create the Loyalty Program Brief

1. Enter and send the following prompt in the project's conversation:

   ```text
   Using the customer documents in this project's Library, write a
   brief for the Zava Brew loyalty program. Save it to the Library
   as loyalty-brief.md.

   Use these sections:

   1. Summary: what the program is and why Maria wants it, in two or
      three sentences.
   2. Customer journey: what the customer does and sees, step by step.
   3. Agreed rules: how stamps are earned, the reward, how customers
      join, and what personal information is shown.
   4. Conflicts: where the documents disagree, what each one says, and
      which decision is the latest.
   5. Open questions: anything still undecided. Don't suggest an answer.
   6. Out of scope: anything the team decided to leave for later.

   Name the source document for each point. For the meeting transcript,
   include the timestamp. If something isn't covered, say "Not stated".

   Don't change the original documents or any code.
   ```

2. Open the **Library** tab. `loyalty-brief.md` should appear as an **Agent** file, alongside Maria's documents, which are **User** files.

3. Open the brief and compare it with the documents. The wording will vary, but it should reflect the following:

   | Section | Topic | What the documents say |
   |---|---|---|
   | Agreed rules | Reward | Collect eight stamps, then the next drink is free |
   | Agreed rules | Stamps | One stamp per drink, regardless of size or type |
   | Agreed rules | Joining | Enter an `04` mobile number, or skip it. No app or password |
   | Agreed rules | Invalid number | Tell the customer so they can fix it |
   | Agreed rules | Stamp count | Show it on the thank you page after they order |
   | Agreed rules | Privacy | Show only the last three digits of the number |
   | Conflicts | Reward | Maria's email says every 10th coffee is free. The transcript settles on eight stamps |
   | Open questions | Using the reward | Is it applied automatically, or does the customer choose when? |
   | Open questions | Eligible drinks | Can the free drink be any drink? |
   | Out of scope | Barista screen | Showing regular customers on the barista screen is a separate job |

4. If something is missing, or Copilot has settled an undecided point itself, ask it to correct the brief.

## 2.2 — Build the loyalty program using the project context

The whole program is too big to build in one go, and part of it is still undecided. In the meeting, the stakeholders suggest a way forward: "I'd get the stamps going first and do the free coffee after that." Maria agrees, so you'll build only the stamps.

The project already holds the brief and Maria's documents, so your prompt only needs to describe the goal and its limits. Enter and send the following in the project's conversation:

```text
Customers should be able to collect loyalty stamps when they order.
Build this using loyalty-brief.md in the Library.

Build only the stamps for now. Leave out the free drink, the barista
screen, and looking up stamps before ordering.
```

### Follow and steer the session

Open the **Overview** tab to follow the work. The session moves between these groups:

| Group | What it means |
|---|---|
| **Working** | The agent is still building |
| **Needs input** | The agent is waiting for a decision, a review or a permission |
| **Open** | The work has an open pull request |
| **Done** | The work is finished |

![The project Overview, with the loyalty stamps session under Needs input](../docs/assets/lab-02/06-overview-session.png)

You don't have to wait until the session finishes to give feedback. In the transcript, Maria says that people who don't want to give their number can skip it: "Don't make it a big thing."

While the session is working, select it in **Overview** and use **Steer this session** to send:

```text
Make it obvious that the mobile number is optional. A customer who
ignores it should be able to place an order without any extra steps.
```

![The prompt box of a working session, showing Steer this session](../docs/assets/lab-02/02-steer-session.png)

### Review the changes

Once Copilot completes the implementation, open the session from **Overview**, then open **Changes** to review the code.

1. Confirm that the changes follow the brief and leave out the free drink.
2. Check that an order and its stamps are saved together, so one can't be saved without the other.
3. Check that the tests cover an order without a mobile number and an order with an invalid one.
4. If something isn't right, provide feedback in the session and ask Copilot to address it.

### Test the application

Select **Run** to open the application in the browser canvas. Test the following scenarios in order, using the made-up number `0412 345 678`:

| Action | Expected result |
|---|---|
| Order three drinks with the mobile number | The confirmation shows 3 stamps and a number ending in 678, never the full number |
| Start a new order for one drink with the same number | The confirmation shows 4 stamps |
| Order a drink without a number | The order is placed and no stamps are shown |
| Enter `12345` as the mobile number and try to place the order | The order is not placed and an error explains that the number must be a valid `04` mobile number |

### Create and merge the pull request

1. Select **Create PR**, unless Copilot has already created the pull request. Confirm that the base repository is **your fork**.
2. Review the pull request and confirm that the changes are ready for merging.
3. Open **Agent Merge**, choose the actions it can perform, including merging the pull request, then enable it. If **Agent Merge** isn't available in your plan, merge the pull request yourself once the checks pass.
4. Monitor its progress in the session until the pull request is merged, and confirm that all required checks passed.

---

## Go further


- **Investigate customer feedback:** Ask Copilot to group the feedback in `cafe-feedback.md` into themes, check each item against the code and suggest what to fix first.
- **Turn notes into actions:** Ask Copilot to turn `meeting-notes.md` into a decision log and a list of actions.

> [!TIP]
> Give each project one focused goal, and tell Copilot which Library files to use for each task.

## Learn more

- [Working with projects](https://docs.github.com/en/copilot/how-tos/github-copilot-app/working-with-projects)
- [Working with agent sessions](https://docs.github.com/en/copilot/how-tos/github-copilot-app/agent-sessions)
- [About custom agents](https://docs.github.com/en/copilot/concepts/customizations/custom-agents)
