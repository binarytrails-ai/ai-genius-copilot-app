import type { MenuResponse } from './api.ts';
import { MENU_CATEGORIES, type MenuItem } from './types.ts';

const normalise = (text: string) => text.trim().toLocaleLowerCase('en-AU');

/** Items from every category whose name contains `query`, ignoring case, in menu order. */
export function searchMenu(menu: MenuResponse, query: string): MenuItem[] {
  const needle = normalise(query);
  return MENU_CATEGORIES.flatMap((category) => menu[category] ?? []).filter((item) =>
    normalise(item.name).includes(needle),
  );
}
