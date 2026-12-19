# Zava Brew — kiosk app

The React + Vite + TypeScript front end for Zava Brew, a self-order coffee kiosk. Customers order at `/`, and baristas watch the queue at `/board`. It runs fully offline: fonts come from `@fontsource` and every illustration is inline SVG.

The app is one of three npm workspaces (`shared`, `server`, `app`). Run these commands from the repository root:

| Command | What it does |
|---------|--------------|
| `npm install` | Install dependencies for all workspaces (run once) |
| `npm run dev` | Start the API and the dev server at http://localhost:5173, which proxies `/api` to the API |
| `npm test` | Run the unit and component tests (Vitest + Testing Library) |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run build` | Production build into `dist/` |

## Where things live

- `src/styles/tokens.css` — design tokens (colour, type, space, radius, shadow, motion). Components use only these.
- `src/styles/global.css` — base styles, the focus ring and the skip link
- `src/components/ui/` — `Button`, `Card`, `Chip`, `QuantityStepper` and `Price`
- `src/components/brand/` — the Zava Brew wordmark and cup mark
- `src/components/icons/` — inline SVG UI icons
- `src/illustrations/` — flat category illustrations (coffee, tea, cold drinks, food)
- `src/pages/` — the kiosk shell (`/`) and the barista board placeholder (`/board`)
- `shared/src/money.ts` (in the `@zava-brew/shared` workspace) — formats integer cents as AUD
- `src/**/*.test.ts(x)` — tests, run in CI on every pull request
