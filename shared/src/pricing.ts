import type { MenuItem, NewOrder } from './types.ts';

export interface PricedLine {
  itemId: number;
  quantity: number;
  unitPriceCents: number;
  lineTotalCents: number;
}

export interface PricedOrder {
  lines: PricedLine[];
  totalCents: number;
}

/** Prices order lines against the menu. Throws if a line references an item that isn't on the menu. */
export function priceOrder(lines: NewOrder['lines'], menu: readonly MenuItem[]): PricedOrder {
  const byId = new Map(menu.map((item) => [item.id, item]));
  const priced = lines.map(({ itemId, quantity }) => {
    const item = byId.get(itemId);
    if (!item) {
      throw new Error(`Menu item ${itemId} does not exist.`);
    }
    return { itemId, quantity, unitPriceCents: item.priceCents, lineTotalCents: item.priceCents * quantity };
  });
  return { lines: priced, totalCents: priced.reduce((sum, line) => sum + line.lineTotalCents, 0) };
}
