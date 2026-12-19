import { serve } from '@hono/node-server';
import { createApp } from './app.ts';
import { migrate } from './db/migrate.ts';
import { openDb } from './db/open.ts';
import { seedMenu } from './db/seed.ts';

const port = Number(process.env.PORT ?? 3000);

const db = openDb();
const applied = migrate(db);
if (applied.length > 0) {
  console.log(`Applied migrations: ${applied.join(', ')}`);
}

seedMenu(db);

const server = serve({ fetch: createApp(db).fetch, port }, (info) => {
  console.log(`Zava Brew API listening on http://localhost:${info.port}`);
});

function shutdown() {
  server.close();
  db.close();
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

