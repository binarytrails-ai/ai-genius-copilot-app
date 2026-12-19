import type { DatabaseSync } from 'node:sqlite';
import type { MenuCategory } from '@zava-brew/shared';

type SeedItem = [id: number, name: string, category: MenuCategory, description: string, priceCents: number];

const MENU: SeedItem[] = [
  [1, 'Flat White', 'coffee', 'Double ristretto with silky steamed milk.', 520],
  [2, 'Latte', 'coffee', 'Espresso with plenty of steamed milk.', 520],
  [3, 'Cappuccino', 'coffee', 'Espresso, steamed milk and thick foam, with chocolate on top.', 520],
  [4, 'Long Black', 'coffee', 'Double espresso over hot water.', 480],
  [5, 'Piccolo', 'coffee', 'Short and strong: ristretto with a splash of milk.', 450],
  [6, 'Chai Latte', 'tea', 'Spiced house chai with steamed milk.', 560],
  [7, 'English Breakfast', 'tea', 'Pot of loose-leaf black tea.', 480],
  [8, 'Hot Chocolate', 'tea', 'Rich dark chocolate with steamed milk.', 540],
  [9, 'Iced Latte', 'cold', 'Espresso and cold milk over ice.', 600],
  [10, 'Iced Long Black', 'cold', 'Double espresso over ice and water.', 550],
  [11, 'Cold Brew', 'cold', 'Slow-steeped for 18 hours, served over ice.', 580],
  [12, 'Banana Bread', 'food', 'Toasted, with butter.', 650],
  [13, 'Ham and Cheese Croissant', 'food', 'Toasted, with Dijon.', 880],
  [14, 'Almond Croissant', 'food', 'Twice-baked with frangipane.', 700],
];

/** Inserts the menu. Safe to run more than once: existing items are left untouched. */
export function seedMenu(db: DatabaseSync): void {
  const insert = db.prepare(
    'INSERT OR IGNORE INTO menu_items (id, name, category, description, price_cents, available) VALUES (?, ?, ?, ?, ?, 1)',
  );
  for (const [id, name, category, description, priceCents] of MENU) {
    insert.run(id, name, category, description, priceCents);
  }
}
