# Genius Todo — starter app

A small React + Vite + TypeScript todo app used in the **From Natural Language to Real Action with the GitHub Copilot App** labs.

| Command | What it does |
|---------|--------------|
| `npm install` | Install dependencies (run once) |
| `npm run dev` | Start the dev server at http://localhost:5173 |
| `npm test` | Run the unit and component tests (Vitest + Testing Library) |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run build` | Production build into `dist/` |

## Where things live

- `src/tasks.ts` — the `Task` model and pure state helpers (reducer, filters, persistence)
- `src/App.tsx` — the UI
- `src/*.test.ts(x)` — tests, run in CI on every pull request
