import type { DatabaseSync } from 'node:sqlite';
import { Hono } from 'hono';
import type { ApiErrorBody, HealthResponse } from '@zava-brew/shared';
import { registerFeatureRoutes } from './routes/index.ts';
import { menuRoutes } from './routes/menu.ts';
import { orderRoutes } from './routes/orders.ts';

/** Builds the API. Takes the database as an argument and has no side effects, so tests can import it. */
export function createApp(db: DatabaseSync) {
  const app = new Hono().basePath('/api');

  app.get('/health', (c) => {
    db.prepare('SELECT 1').get();
    return c.json<HealthResponse>({ ok: true });
  });

  app.route('/menu', menuRoutes(db));
  app.route('/orders', orderRoutes(db));
  registerFeatureRoutes(app, db);

  app.notFound((c) =>
    c.json<ApiErrorBody>({ error: { code: 'NOT_FOUND', message: `No route for ${c.req.method} ${c.req.path}.` } }, 404),
  );

  app.onError((err, c) => {
    console.error(err);
    return c.json<ApiErrorBody>({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' } }, 500);
  });

  return app;
}

