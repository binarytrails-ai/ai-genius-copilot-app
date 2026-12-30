# Zava Brew — Copilot instructions

Zava Brew is a self-order coffee kiosk for a small café. Customers order at a touch-screen kiosk (`/`) and baristas see the queue on the barista board (`/board`). It is the demo app for the GitHub Copilot app workshop, so it must run fully offline on a laptop with no accounts or API keys.

## Layout

```
src/client/  # React + Vite + TypeScript kiosk and barista board (the UI)
src/api/     # Hono API on Node, SQLite via node:sqlite
src/shared/  # Types and pure logic shared by client and api (cart, pricing, parsing)
docs/brief/  # The café owner's brief: intentionally messy source material
```

## Commands (run from the repository root)

| Command | What it does |
|---|---|
| `npm install` | Install all workspaces |
| `npm run dev` | Start the API and the Vite dev server together (Vite proxies `/api`) |
| `npm test` | Run Vitest across all workspaces |
| `npm run test:e2e` | Run the Playwright end-to-end suite in `e2e/` (headless) |
| `npm run test:e2e:ui` | Open Playwright UI mode to watch and step through the e2e tests |
| `npm run typecheck` | Type-check all workspaces |
| `npm run build` | Production build |
| `npm run db:reset` | Delete and re-seed the local SQLite database |

Use Node 24 or later (see `.nvmrc`). If a command doesn't exist yet, the scaffold issue hasn't landed; don't invent a replacement.

## Conventions

- **Money is integer cents in AUD.** Never use floats for prices. Format with `Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' })` at display time only.
- **Shared types live in `src/shared/`.** The app and server import from there; don't duplicate a type in both.
- **The server is the source of truth for prices.** The client sends item IDs and quantities; the server recomputes totals.
- **No external network at runtime.** No CDNs, Google Fonts, remote images, analytics, API keys or AI models. Fonts come from `@fontsource`, and illustrations are inline SVG.
- **No runtime AI.** Features that sound smart (natural-language ordering, recommendations) are rule-based TypeScript in `src/shared/`, so they're deterministic and testable.
- **Australian context.** en-AU spelling and formats; loyalty uses an AU mobile number (`04xx xxx xxx`), not a login.
- **Accessibility is a requirement.** Everything works by keyboard, touch targets are at least 44×44 px, text contrast meets WCAG AA, and motion respects `prefers-reduced-motion`.

## Working on an issue

- Stay inside the files and folders the issue lists under **Scope**. If you must touch something else, say why in the PR.
- Add or update Vitest tests with every behaviour change, and run `npm test` and `npm run typecheck` before you finish.
- Tests should break when behaviour changes, not when copy or the menu changes. In Vitest as well as Playwright, find elements by role and accessible name, and assert on structure, labels and numbers rather than headings, messages or other UI copy (match numbers with a regex if needed). In API tests, read item IDs and prices from the seeded database rather than hard-coding seed names, IDs, prices or the category list.
- If you change the kiosk flow (menu, cart, placing an order, confirmation), also run `npm run test:e2e`.
- Keep PRs small and focused on one issue. Reference it with `Closes #n`.
- For UI work, optionally include a screenshot of the result in the PR description.

## End-to-end tests (Playwright)

- `e2e/kiosk.spec.ts` covers the critical journeys only: menu tabs, a desktop order, a mobile order through the bottom sheet, and the menu error and retry state. Keep it to 3–4 tests, and put detailed behaviour in Vitest tests.
- `playwright.config.ts` starts its own API on port 3100, with an in-memory database, and Vite on port 5180. It never touches `src/api/data/zava-brew.db` and doesn't clash with `npm run dev` or Aspire.
- Find elements by role and accessible name. Don't assert on UI copy, which changes often; assert on structure, labels and numbers. Mock API failures with `page.route('**/api/...')`.
- First run on a new machine: `npx playwright install chromium`.

## Skills

Load the matching skill before you start:

- `zava-brew-design`: any UI, styling, illustration or animation work
- `api-conventions`: anything under `src/api/` or the API contract in `src/shared/`
- `testing`: writing or fixing tests

Two third-party skills are vendored in `.github/skills/` (Apache-2.0, licences included). Use them alongside `zava-brew-design`, which wins on any conflict:

- `modern-web-guidance`: run its `search` before writing HTML, CSS or client-side JS, and follow the retrieved guide
- `impeccable`: use `critique`, `audit` or `polish` to review UI work before you open the PR
