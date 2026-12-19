import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { migrate } from './migrate.ts';
import { openDb } from './open.ts';

let db: DatabaseSync;
let dir: string;

beforeEach(() => {
  db = openDb(':memory:');
  dir = mkdtempSync(join(tmpdir(), 'zava-migrations-'));
});

afterEach(() => {
  db.close();
  rmSync(dir, { recursive: true, force: true });
});

const tableNames = () =>
  (db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name").all() as { name: string }[]).map(
    (row) => row.name,
  );

describe('migrate', () => {
  it('applies the bundled migrations once', () => {
    expect(migrate(db)).toContain('001_init.sql');
    expect(migrate(db)).toEqual([]);
  });

  it('applies pending files in filename order and ignores non-migration files', () => {
    writeFileSync(join(dir, '002_add_b.sql'), 'ALTER TABLE a ADD COLUMN b TEXT;');
    writeFileSync(join(dir, '001_create_a.sql'), 'CREATE TABLE a (id INTEGER PRIMARY KEY);');
    writeFileSync(join(dir, 'notes.txt'), 'not a migration');

    expect(migrate(db, dir)).toEqual(['001_create_a.sql', '002_add_b.sql']);
    expect(tableNames()).toEqual(['a', 'migrations']);
  });

  it('rolls back a failing migration and does not record it', () => {
    writeFileSync(join(dir, '001_bad.sql'), 'CREATE TABLE ok (id INTEGER); NOT VALID SQL;');

    expect(() => migrate(db, dir)).toThrow('Migration 001_bad.sql failed');
    expect(tableNames()).toEqual(['migrations']);
    expect(db.prepare('SELECT COUNT(*) AS n FROM migrations').get()).toEqual({ n: 0 });
  });
});
