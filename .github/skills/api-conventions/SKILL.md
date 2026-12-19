---
name: api-conventions
description: Conventions for the Zava Brew API in src/api/ — Hono routes, node:sqlite access, migrations and seed data, validation, error shape, pricing and Server-Sent Events. Use when adding or changing an endpoint, a table, seed data, or the API types in src/shared/.
---

# Zava Brew API conventions

The API is a small [Hono](https://hono.dev) app on Node 24, using the built-in `node:sqlite` module. There is no ORM and no external database.

## Structure

```
src/api/src/
  app.ts          # createApp(db) → Hono app; no side effects, so tests can import it
  index.ts        # opens the DB, runs migrations + seed, starts the server
  db/
    open.ts       # openDb(path) → DatabaseSync; ':memory:' in tests
    migrations/   # 001_init.sql, 002_….sql — applied in order, tracked in a migrations table
    seed.ts       # idempotent seed of menu items
  routes/         # one file per resource: menu.ts, orders.ts, …
```

- `createApp(db)` takes the database as an argument. Never import a module-level singleton DB into a route.
- Mount every route under `/api`. The Vite dev server proxies `/api` to the server.
- The database file lives at `src/api/data/zava-brew.db` and is git-ignored. `npm run db:reset` deletes it and re-seeds.

## Database

- Use prepared statements (`db.prepare(sql).all(params)`) with named or positional parameters. Never build SQL with string interpolation.
- Wrap multi-statement writes (an order plus its lines) in a transaction: `BEGIN` / `COMMIT`, with `ROLLBACK` in a `catch`.
- Columns use `snake_case`; TypeScript uses `camelCase`. Map them in one place per table.
- Store money as `INTEGER` cents. Store timestamps as ISO 8601 `TEXT` in UTC.
- Schema changes are new migration files. Never edit a migration that has already merged.

## Requests and responses

- Validate every request body at the edge of the route before touching the DB. Use a small hand-written validator or `zod` if it's already a dependency; don't add a dependency just for one route.
- Success responses return the resource directly (`200` or `201`), not wrapped in `{ data }`.
- Errors always use this shape and an appropriate status:

  ```json
  { "error": { "code": "ITEM_NOT_FOUND", "message": "Menu item 99 does not exist." } }
  ```

  Codes are `UPPER_SNAKE_CASE`. Use `400` for validation, `404` for unknown IDs, `409` for state conflicts, and `500` only for unexpected failures (and log them).
- Request and response types live in `src/shared/` and are imported by both the app and the server.

## Pricing

- The client sends `{ itemId, quantity, options }` only. The server looks up prices and recomputes line and order totals. Never trust a price from the client.
- Put pricing rules (modifiers, discounts, loyalty) in pure functions in `src/shared/pricing.ts` so they can be unit-tested and reused for the client-side preview.

## Live updates (barista board)

- Use **Server-Sent Events** at `GET /api/orders/stream` with Hono's `streamSSE` helper.
- Send a named event per change (`order.created`, `order.updated`) whose `data` is the JSON order.
- Send a comment heartbeat every 15 seconds so idle connections stay open, and clean up on abort.
- Keep the in-process broadcaster in `src/api/src/events.ts`. No message broker.

## Checklist

- [ ] The route is covered by a test using `app.request()` against an in-memory DB (see the `testing` skill)
- [ ] Invalid input returns the error shape with a `4xx` status
- [ ] New types are exported from `src/shared/`
- [ ] No string-built SQL, no floats for money, and no network calls
