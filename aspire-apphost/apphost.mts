// Aspire TypeScript AppHost for Zava Brew: runs the API and the kiosk together.
// Start it from the repository root with `npm run aspire:start` (or `aspire start`).
// For more information, see: https://aspire.dev

import { resolve } from 'node:path';
import { createBuilder } from './.aspire/modules/aspire.mjs';

const builder = await createBuilder();

// Database: the same SQLite file `npm run dev` uses (src/api/data/zava-brew.db), so both
// ways of running the app share one menu and order history. The API creates, migrates and
// seeds it on start. SQLiteWeb is a browser UI for the file; it runs in a container, so it
// needs Docker or Podman.
const sqlite = await builder
  .addSqlite('sqlite', {
    databasePath: resolve(import.meta.dirname, '../src/api/data'),
    databaseFileName: 'zava-brew.db',
  })
  .withSqliteWeb();

// The npm workspaces share one node_modules at the repository root, so run `npm install`
// there once. `install: false` stops Aspire from running npm install per resource, which
// collides on Windows when both resources start at the same time.

// API: Hono on Node (src/api/). `npm run dev` runs `node --watch src/index.ts`, which reads
// PORT, and SQLITE_DATASOURCE (the database file path) from the reference below.
const api = await builder
  .addNodeApp('api', '../src/api', 'src/index.ts')
  .withNpm({ install: false })
  .withRunScript('dev')
  .withReference(sqlite)
  .withHttpEndpoint({ env: 'PORT' })
  .withHttpHealthCheck({ path: '/api/health' });

// Kiosk: Vite + React (src/client/). The Vite dev server proxies /api to API_URL.
await builder
  .addViteApp('web', '../src/client')
  .withNpm({ install: false })
  .withEnvironment('API_URL', api.getEndpoint('http'))
  .withEnvironment('BROWSER', 'none')
  .waitFor(api)
  .withExternalHttpEndpoints();

await builder.build().run();
