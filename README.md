# From Natural Language to Real Action with the GitHub Copilot App

A Microsoft AI Genius hands-on workshop. In three labs you use the **GitHub Copilot app** to grow **Zava Brew**, a small React + TypeScript self-order coffee kiosk and barista board, with plans, tests, several agents working in parallel, and automations that handle the busywork.

## Start the workshop

- **Workshop site:** [binarytrails-ai.github.io/ai-genius-copilot-app](https://binarytrails-ai.github.io/ai-genius-copilot-app/)
- **Or read it here:** start at [workshop/README.md](./workshop/README.md), then [prerequisites](./workshop/00-prereqs.md)

Participants create their own copy with **Use this template** (tick **Include all branches**), so they can file issues and open pull requests.

## Repository structure

```
├── src/
│   ├── client/          # Zava Brew kiosk (/) and barista board (/board): React + Vite + TypeScript
│   ├── api/             # Zava Brew API: Hono on Node 24 with node:sqlite
│   └── shared/          # Types and pure logic shared by client/ and api/
├── aspire-apphost/      # Optional Aspire AppHost (TypeScript) that runs src/client/ and src/api/ together
├── workshop/            # Lab content (markdown, rendered by the site)
│   ├── README.md        # Workshop overview
│   ├── 00-prereqs.md
│   └── lab-01.md … lab-03.md
├── docs/                # Workshop site (GitHub Pages)
│   ├── index.html       # Landing page
│   ├── step.html        # Lab viewer (renders workshop/ markdown)
│   └── assets/          # AI Genius logos, backgrounds, favicon
├── .github/
│   ├── workflows/ci.yml       # Typecheck, test and build the workspaces on every PR
│   ├── workflows/deploy.yml   # Publish docs/ to GitHub Pages (this repo only)
│   ├── instructions/          # Authoring rules for workshop/ and docs/
│   └── ISSUE_TEMPLATE/        # Feature request template used in the labs
└── LICENSE
```

The `lab-02-start` branch contains the reference result of Lab 1, so anyone who falls behind can still do Lab 2.

## Run the app locally

You need Node 24 or later (see `.nvmrc`). Run everything from the repository root:

```bash
npm install
npm run dev        # API on http://localhost:3000, kiosk on http://localhost:5173 (proxies /api)
npm test           # Vitest across src/shared/, src/api/ and src/client/
npm run typecheck
npm run build
npm run db:reset   # Delete and re-create the local SQLite database in src/api/data/
```

### Run it with Aspire (optional)

[Aspire](https://aspire.dev) runs the API and the kiosk together and gives you a dashboard with their status, logs and health. The AppHost is TypeScript (`aspire-apphost/apphost.mts`), so you don't need .NET.

```bash
npm install -g @microsoft/aspire-cli   # once
npm install                            # once, at the repository root
npm run aspire:start                   # or: aspire start
```

The terminal prints the dashboard link. Aspire picks the ports, so open the kiosk from the `web` resource in the dashboard. The `sqlite-sqliteweb` resource opens a browser view of the database (`src/api/data/zava-brew.db`, the same file `npm run dev` uses). It runs in a container, so it needs Docker or Podman. Stop it with Ctrl+C (or `aspire stop` if you used `aspire start`). Stop any `npm run dev` first: Vite won't run two dev servers for the same project.

## Run the workshop site locally

From the repository root (the site loads lab content from `../workshop/`):

```bash
python -m http.server 8000
```

Then open http://localhost:8000/docs/.

## Publishing

The site deploys to GitHub Pages on every push to `main` that changes `docs/` or `workshop/`. In the repository settings, set **Pages → Source** to **GitHub Actions**, and tick **Template repository** under **General** so participants can use **Use this template**.

## Copilot customisations

Agents working on this repository pick these up automatically:

- `.github/copilot-instructions.md`: project conventions and commands
- `.github/skills/`: `zava-brew-design`, `api-conventions` and `testing` (project skills), plus vendored copies of [`impeccable`](https://impeccable.style) and [`modern-web-guidance`](https://developer.chrome.com/docs/modern-web-guidance) (Apache-2.0)

## License

This project is licensed under the terms of the MIT open source license. See [LICENSE](./LICENSE) for the full terms.

## Support

This project is provided as-is, and may be updated over time. If you have questions, please open an issue.
