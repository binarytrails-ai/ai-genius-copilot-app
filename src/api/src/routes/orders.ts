import type { DatabaseSync } from 'node:sqlite';
import { Hono } from 'hono';
import { priceOrder } from '@zava-brew/shared';
import type { ApiErrorBody, CreateOrderResponse, NewOrder } from '@zava-brew/shared';
import { listAvailableMenu } from './menu.ts';

const MAX_LINES = 50;
const MAX_QUANTITY = 20;

const invalid = (message: string): { status: 400; body: ApiErrorBody } => ({
  status: 400,
  body: { error: { code: 'INVALID_ORDER', message } },
});

/** Validates the request body. Only `itemId` and `quantity` are read; anything else (such as a price) is ignored. */
function parseNewOrder(body: unknown): NewOrder | ReturnType<typeof invalid> {
  const rawLines = (body as { lines?: unknown } | null)?.lines;
  if (!Array.isArray(rawLines) || rawLines.length === 0) {
    return invalid('An order needs at least one line.');
  }
  if (rawLines.length > MAX_LINES) {
    return invalid(`An order can have at most ${MAX_LINES} lines.`);
  }
  const lines: NewOrder['lines'] = [];
  for (const raw of rawLines) {
    const { itemId, quantity } = (raw ?? {}) as { itemId?: unknown; quantity?: unknown };
    if (!Number.isInteger(itemId)) {
      return invalid('Each line needs an integer itemId.');
    }
    if (!Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > MAX_QUANTITY) {
      return invalid(`Each quantity must be a whole number from 1 to ${MAX_QUANTITY}.`);
    }
    lines.push({ itemId: itemId as number, quantity: quantity as number });
  }
  const ids = new Set(lines.map((l) => l.itemId));
  if (ids.size !== lines.length) {
    return invalid('Each item can appear on only one line.');
  }
  return { lines };
}

export function orderRoutes(db: DatabaseSync) {
  const routes = new Hono();

  routes.post('/', async (c) => {
    const body = await c.req.json().catch(() => null);
    const parsed = parseNewOrder(body);
    if ('status' in parsed) {
      return c.json<ApiErrorBody>(parsed.body, parsed.status);
    }

    const menu = listAvailableMenu(db);
    const known = new Set(menu.map((item) => item.id));
    const missing = parsed.lines.find((line) => !known.has(line.itemId));
    if (missing) {
      return c.json<ApiErrorBody>(
        { error: { code: 'ITEM_NOT_FOUND', message: `Menu item ${missing.itemId} does not exist.` } },
        404,
      );
    }

    const priced = priceOrder(parsed.lines, menu);

    db.exec('BEGIN IMMEDIATE');
    try {
      const { next } = db.prepare('SELECT COALESCE(MAX(number), 0) + 1 AS next FROM orders').get() as { next: number };
      const { lastInsertRowid } = db
        .prepare('INSERT INTO orders (number, status, total_cents, created_at) VALUES (?, ?, ?, ?)')
        .run(next, 'new', priced.totalCents, new Date().toISOString());
      const id = Number(lastInsertRowid);
      const insertLine = db.prepare(
        'INSERT INTO order_lines (order_id, item_id, qty, unit_price_cents) VALUES (?, ?, ?, ?)',
      );
      for (const line of priced.lines) {
        insertLine.run(id, line.itemId, line.quantity, line.unitPriceCents);
      }
      db.exec('COMMIT');
      return c.json<CreateOrderResponse>({ id, number: next, totalCents: priced.totalCents }, 201);
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  });

  return routes;
}
