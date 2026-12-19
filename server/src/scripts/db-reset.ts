import { rmSync } from 'node:fs';
import { migrate } from '../db/migrate.ts';
import { DEFAULT_DB_PATH, openDb } from '../db/open.ts';
import { seedMenu } from '../db/seed.ts';

for (const suffix of ['', '-wal', '-shm', '-journal']) {
  rmSync(`${DEFAULT_DB_PATH}${suffix}`, { force: true });
}

const db = openDb(DEFAULT_DB_PATH);
const applied = migrate(db);
seedMenu(db);
db.close();

console.log(`Reset ${DEFAULT_DB_PATH} (${applied.length} migration(s) applied, menu seeded).`);

