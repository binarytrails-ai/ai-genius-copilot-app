import { describe, expect, it } from 'vitest';
import type { MenuResponse } from './api.ts';
import { searchMenu } from './search.ts';
import type { MenuCategory, MenuItem } from './types.ts';

const item = (id: number, name: string, category: MenuCategory): MenuItem => ({
  id,
  name,
  category,
  description: 'latte',
  priceCents: 500,
  available: true,
});

const menu: MenuResponse = {
  cold: [item(3, 'Iced Latte', 'cold')],
  coffee: [item(1, 'Latte', 'coffee'), item(2, 'Long black', 'coffee')],
};

describe('searchMenu', () => {
  it.each([
    ['latte', [1, 3]],
    ['  LaTtE ', [1, 3]],
    ['ong bl', [2]],
    ['mocha', []],
  ])('matches %j by name across categories', (query, ids) => {
    expect(searchMenu(menu, query).map((found) => found.id)).toEqual(ids);
  });
});
