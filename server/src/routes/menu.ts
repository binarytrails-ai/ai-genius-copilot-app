import type { DatabaseSync } from 'node:sqlite';
import { Hono } from 'hono';
import { MENU_CATEGORIES } from '@zava-brew/shared';
import type { MenuItem, MenuResponse } from '@zava-brew/shared';

interface MenuRow {
  id: number;
  name: string;
  category: MenuItem['category'];
  description: string;
  price_cents: number;
  available: number;
}

const toMenuItem = (row: MenuRow): MenuItem => ({
  id: row.id,
  name: row.name,
  category: row.category,
  description: row.description,
  priceCents: row.price_cents,
  available: row.available === 1,
});

/** Available menu items, in display order. */
export function listAvailableMenu(db: DatabaseSync): MenuItem[] {
  const rows = db.prepare('SELECT * FROM menu_items WHERE available = 1 ORDER BY id').all() as unknown as MenuRow[];
  return rows.map(toMenuItem);
}

export function menuRoutes(db: DatabaseSync) {
  const routes = new Hono();

  routes.get('/', (c) => {
    const grouped: MenuResponse = {};
    const items = listAvailableMenu(db);
    for (const category of MENU_CATEGORIES) {
      const inCategory = items.filter((item) => item.category === category);
      if (inCategory.length > 0) grouped[category] = inCategory;
    }
    return c.json<MenuResponse>(grouped);
  });

  return routes;
}
