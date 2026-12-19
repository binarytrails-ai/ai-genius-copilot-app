import type { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from './app.ts';
import { migrate } from './db/migrate.ts';
import { openDb } from './db/open.ts';
import { seedMenu } from './db/seed.ts';

let db: DatabaseSync;

beforeEach(() => {
  db = openDb(':memory:');
  migrate(db);
  seedMenu(db);
});

afterEach(() => {
  db.close();
});

describe('GET /api/health', () => {
  it('returns { ok: true }', async () => {
    const res = await createApp(db).request('/api/health');

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});

describe('unknown routes', () => {
  it('return the error shape with 404', async () => {
    const res = await createApp(db).request('/api/nope');

    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({
      error: { code: 'NOT_FOUND', message: 'No route for GET /api/nope.' },
    });
  });
});

describe('GET /api/menu', () => {
  it('groups available items by category with integer cents', async () => {
    const res = await createApp(db).request('/api/menu');
    const body = (await res.json()) as Record<string, { id: number; name: string; priceCents: number }[]>;

    expect(res.status).toBe(200);
    expect(Object.keys(body)).toEqual(['coffee', 'tea', 'cold', 'food']);
    expect(body.coffee?.find((i) => i.name === 'Flat White')).toMatchObject({ priceCents: 520, available: true });
  });

  it('omits unavailable items', async () => {
    db.prepare("UPDATE menu_items SET available = 0 WHERE name = 'Flat White'").run();
    const body = (await (await createApp(db).request('/api/menu')).json()) as Record<string, { name: string }[]>;

    expect(body.coffee?.map((i) => i.name)).not.toContain('Flat White');
  });
});

describe('POST /api/orders', () => {
  const post = (body: unknown) =>
    createApp(db).request('/api/orders', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  it('prices on the server and saves the order and its lines', async () => {
    const res = await post({
      lines: [
        { itemId: 1, quantity: 2 },
        { itemId: 12, quantity: 1 },
      ],
    });

    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ id: 1, number: 1, totalCents: 2 * 520 + 650 });
    expect(db.prepare('SELECT COUNT(*) AS n FROM order_lines').get()).toEqual({ n: 2 });
    expect(await (await post({ lines: [{ itemId: 1, quantity: 1 }] })).json()).toMatchObject({ number: 2 });
  });

  it('ignores prices sent by the client', async () => {
    const res = await post({ lines: [{ itemId: 1, quantity: 1, priceCents: 1, unitPriceCents: 1 }], totalCents: 1 });

    expect(await res.json()).toMatchObject({ totalCents: 520 });
    expect(db.prepare('SELECT unit_price_cents AS p FROM order_lines').get()).toEqual({ p: 520 });
  });

  it('returns 404 for an unknown item and saves nothing', async () => {
    const res = await post({ lines: [{ itemId: 999, quantity: 1 }] });

    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: { code: 'ITEM_NOT_FOUND', message: 'Menu item 999 does not exist.' } });
    expect(db.prepare('SELECT COUNT(*) AS n FROM orders').get()).toEqual({ n: 0 });
  });

  it.each([
    ['an empty order', { lines: [] }],
    ['a missing lines field', {}],
    ['a negative quantity', { lines: [{ itemId: 1, quantity: -1 }] }],
    ['a zero quantity', { lines: [{ itemId: 1, quantity: 0 }] }],
    ['a fractional quantity', { lines: [{ itemId: 1, quantity: 1.5 }] }],
    ['a non-integer item id', { lines: [{ itemId: 'x', quantity: 1 }] }],
    ['a repeated item', { lines: [{ itemId: 1, quantity: 1 }, { itemId: 1, quantity: 1 }] }],
    ['invalid JSON', '{nope'],
  ])('returns 400 for %s', async (_name, body) => {
    const res = await post(body);

    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ error: { code: 'INVALID_ORDER' } });
  });
});
