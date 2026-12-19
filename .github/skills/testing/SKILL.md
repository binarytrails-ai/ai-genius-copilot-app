---
name: testing
description: How to write and run tests in Zava Brew with Vitest — unit tests for src/shared/ logic, API tests with an in-memory SQLite database, and React component tests with Testing Library. Use when adding a feature, fixing a bug, or when tests or type checks fail.
---

# Testing Zava Brew

Every behaviour change ships with tests. Run `npm test` and `npm run typecheck` from the repository root before you finish.

## What to test where

| Layer | Location | Approach |
|---|---|---|
| Pure logic (cart, pricing, order parsing, loyalty) | `src/shared/src/**/*.test.ts` | Plain Vitest unit tests. This is where most tests belong. |
| API routes | `src/api/src/**/*.test.ts` | `createApp(openDb(':memory:'))` then `app.request()`. No real server, no network. |
| UI components and screens | `src/client/src/**/*.test.tsx` | Vitest + `@testing-library/react` + `@testing-library/user-event` in `jsdom`. |

## Shared logic

- Test inputs and outputs, including edge cases: empty cart, quantity 0, the largest realistic order, unknown item IDs.
- Use table-driven tests (`it.each`) for parsers and pricing rules.
- Money assertions compare integer cents (`expect(total).toBe(1150)`), never formatted strings.

## API

```ts
const db = openDb(':memory:');
migrate(db);
seed(db);
const app = createApp(db);

const res = await app.request('/api/orders', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ lines: [{ itemId: 1, quantity: 2 }] }),
});
expect(res.status).toBe(201);
```

- Create a fresh in-memory DB per test (in `beforeEach`), so tests never share state.
- Assert the status code **and** the body, including the error shape for failures.

## UI

- Query by role, label or visible text (`getByRole('button', { name: /add flat white/i })`), never by class name or test ID unless there's no accessible alternative. If you can't find an element by role, fix its accessibility first.
- Drive interactions with `userEvent`, not `fireEvent`.
- Mock `fetch` at the boundary (`vi.stubGlobal('fetch', …)`) with realistic responses from `src/shared/` types. Cover the loading, error and empty states, not just the loaded state.
- Don't use snapshot tests.

## When a test fails

1. Read the failure and reproduce it with `npx vitest run <file>`.
2. Decide whether the code or the test is wrong. Fix the code unless the test encodes an outdated requirement, and say which it was in the PR.
3. Never delete, skip or weaken an assertion just to get a green run.
