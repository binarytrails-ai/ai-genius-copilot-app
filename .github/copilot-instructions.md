# Zava Brew — Copilot instructions

Zava Brew is a self-order coffee kiosk for a small café. Customers order at a touch-screen kiosk (`/`) and baristas see the queue on the barista board (`/board`). It is the demo app for the GitHub Copilot app workshop, so it must run fully offline on a laptop with no accounts or API keys.

## Layout

```
app/        # React + Vite + TypeScript kiosk and barista board (the UI)
server/     # Hono API on Node, SQLite via node:sqlite
shared/     # Types and pure logic shared by app and server (cart, pricing, parsing)
docs/brief/ # The café owner's brief: intentionally messy source material
```

## Commands (run from the repository root)

| Command | What it does |
|---|---|
| `npm install` | Install all workspaces |
| `npm run dev` | Start the API and the Vite dev server together (Vite proxies `/api`) |
| `npm test` | Run Vitest across all workspaces |
| `npm run typecheck` | Type-check all workspaces |
| `npm run build` | Production build |
| `npm run db:reset` | Delete and re-seed the local SQLite database |

Use Node 24 or later (see `.nvmrc`). If a command doesn't exist yet, the scaffold issue hasn't landed; don't invent a replacement.

## Conventions

- **Money is integer cents in AUD.** Never use floats for prices. Format with `Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' })` at display time only.
- **Shared types live in `shared/`.** The app and server import from there; don't duplicate a type in both.
- **The server is the source of truth for prices.** The client sends item IDs and quantities; the server recomputes totals.
- **No external network at runtime.** No CDNs, Google Fonts, remote images, analytics, API keys or AI models. Fonts come from `@fontsource`, and illustrations are inline SVG.
- **No runtime AI.** Features that sound smart (natural-language ordering, recommendations) are rule-based TypeScript in `shared/`, so they're deterministic and testable.
- **Australian context.** en-AU spelling and formats; loyalty uses an AU mobile number (`04xx xxx xxx`), not a login.
- **Accessibility is a requirement.** Everything works by keyboard, touch targets are at least 44×44 px, text contrast meets WCAG AA, and motion respects `prefers-reduced-motion`.

## Working on an issue

- Stay inside the files and folders the issue lists under **Scope**. If you must touch something else, say why in the PR.
- Add or update Vitest tests with every behaviour change, and run `npm test` and `npm run typecheck` before you finish.
- Keep PRs small and focused on one issue. Reference it with `Closes #n`.
- For UI work, include a screenshot of the result in the PR description.

## Skills

Load the matching skill before you start:

- `zava-brew-design`: any UI, styling, illustration or animation work
- `api-conventions`: anything under `server/` or the API contract in `shared/`
- `testing`: writing or fixing tests

Two third-party skills are vendored in `.github/skills/` (Apache-2.0, licences included). Use them alongside `zava-brew-design`, which wins on any conflict:

- `modern-web-guidance`: run its `search` before writing HTML, CSS or client-side JS, and follow the retrieved guide
- `impeccable`: use `critique`, `audit` or `polish` to review UI work before you open the PR
