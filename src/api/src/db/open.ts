import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

/** Default on-disk database: `src/api/data/zava-brew.db` (git-ignored). */
export const DEFAULT_DB_PATH = fileURLToPath(new URL('../../data/zava-brew.db', import.meta.url));

/** Opens a SQLite database. Pass `':memory:'` in tests. */
export function openDb(path: string = DEFAULT_DB_PATH): DatabaseSync {
  if (path !== ':memory:') {
    mkdirSync(dirname(path), { recursive: true });
  }
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON;');
  return db;
}
