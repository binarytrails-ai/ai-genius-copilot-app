import type { DatabaseSync } from 'node:sqlite';
import type { Hono } from 'hono';

type FeatureRoute = readonly [path: string, factory: (db: DatabaseSync) => Hono];

/** Feature routers, mounted under /api. Add one line per feature, e.g. ['/loyalty', loyaltyRoutes]. */
const featureRoutes: readonly FeatureRoute[] = [];

export function registerFeatureRoutes(app: Hono, db: DatabaseSync) {
  for (const [path, factory] of featureRoutes) {
    app.route(path, factory(db));
  }
}
