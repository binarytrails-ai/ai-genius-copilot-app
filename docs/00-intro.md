<!--
<p align="center">
  <img src="https://raw.githubusercontent.com/binarytrails-ai/ai-genius-copilot-app/main/docs/assets/ai-genius-logo-dark.png#gh-dark-mode-only" alt="Microsoft AI Genius" width="320" class="logo-dark" style="border: 0; margin: 0 auto;">
  <img src="https://raw.githubusercontent.com/binarytrails-ai/ai-genius-copilot-app/main/docs/assets/ai-genius-logo-light.png#gh-light-mode-only" alt="Microsoft AI Genius" width="320" class="logo-light" style="border: 0; margin: 0 auto;">
</p>
-->

# Welcome!👋

## From Natural Language to Real Action with the GitHub Copilot App

Developer work involves more than writing code. Understanding unfamiliar projects, maintaining documentation, and turning scattered information into actionable next steps can require significant manual effort.

This workshop explores how to move from asking AI questions to directing agents to carry out practical development tasks within defined boundaries.

## Target audience

This workshop is designed for:

- **Developers** interested in using AI agents to plan, implement, and validate code changes.
- **GitHub Copilot users** who want to explore agent-driven development beyond their IDE.
- **Software engineers** looking to incorporate project instructions, reusable skills, and automated checks into their development workflows.
- **Technical leads and engineering teams** exploring how agents can collaborate on development tasks while keeping developers in control.

You don't need prior experience with agentic development. Familiarity with GitHub, Git, and basic React or TypeScript development will be helpful.

## What you'll learn

By the end of the workshop you'll be able to:

1. **Explore the GitHub Copilot app**: understand how it supports agent-driven development, including tasks involving project files and documentation beyond writing code
2. **Direct agents using natural language**: define clear goals, identify relevant inputs, set boundaries, and describe the expected results
3. **Understand planning and execution**: see how agents propose an approach, use available tools, and carry out multi-step tasks
4. **Work with project information**: extract key details, summarize documentation, and generate structured outputs from accessible files
5. **Review and steer agent work**: inspect proposed changes, provide feedback, and verify results before accepting them
6. **Build a foundation for agentic workflows**: understand how instructions, context, tools, and permissions shape what an agent can do

## What you'll build

Throughout this workshop, you'll work with **Zava Brew**, a self-service coffee ordering application built with React and TypeScript. Customers can browse the menu, customise drinks, and place orders through a touchscreen kiosk.

The application also includes a barista board for staff to manage and fulfil orders. The barista board is currently a placeholder, so this workshop will focus on developing and improving the kiosk.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/zava-brew-kiosk.png">
  <img src="assets/zava-brew-kiosk.gif" alt="Placing an order at the Zava Brew self-order kiosk: adding coffees and an iced drink to the cart, then getting an order number">
</picture>

## Labs

The labs are designed to build progressively, starting with the basics of using the GitHub Copilot app and moving towards more advanced development workflows and automation.

Along the way, you'll explore different patterns for working with AI agents, from understanding a project and planning changes to implementing features, reviewing results, and setting up automation.

The workflows demonstrated are just one possible approach. How you choose to use these capabilities will depend on your team's practices, your organisation's development processes, and what works best for you.

| | Lab | Level |
|---|-----|-------|
| 0 | [Setup Instructions][ex0] | Setup |
| 1 | [Explore the GitHub Copilot App][lab1] | Beginner |
| 2 | [Work with Project Context][lab2] | Intermediate |
| 3 | [Automate Your Development Workflow][lab3] | Intermediate |

## References

- [GitHub Copilot app overview](https://docs.github.com/copilot/concepts/agents/github-copilot-app): an introduction to the app and its capabilities
- [Getting started with the GitHub Copilot app](https://docs.github.com/copilot/how-tos/github-copilot-app/getting-started): official setup guidance
- [GitHub Copilot app how-to guides](https://docs.github.com/en/copilot/how-tos/github-copilot-app): the full set of official how-to guides for the app
- [GitHub Copilot app for Beginners](https://awesome-copilot.github.com/learning-hub/app-for-beginners/): a free, self-paced course that goes deeper on each feature
- [Awesome GitHub Copilot](https://github.com/github/awesome-copilot): community skills, agents, instructions and canvases
- [GitHub Copilot app changelog](https://github.com/github/app/blob/main/changelog.md)

[ex0]: ./01-setup.md
[lab1]: ./lab-01.md
[lab2]: ./lab-02.md
[lab3]: ./lab-03.md
