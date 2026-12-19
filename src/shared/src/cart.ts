import type { MenuItem } from './types.ts';

export const MAX_LINE_QUANTITY = 20;

export interface CartLine {
  itemId: number;
  name: string;
  /** Integer cents in AUD. Display only; the server recomputes prices. */
  unitPriceCents: number;
  quantity: number;
}

export type Cart = readonly CartLine[];

const clamp = (quantity: number) => Math.min(MAX_LINE_QUANTITY, Math.max(0, Math.trunc(quantity) || 0));

/** Adds one of an item, or increases its quantity (up to the per-line maximum). */
export function addItem(cart: Cart, item: Pick<MenuItem, 'id' | 'name' | 'priceCents'>): Cart {
  const existing = cart.find((line) => line.itemId === item.id);
  if (existing) {
    return setQty(cart, item.id, existing.quantity + 1);
  }
  return [...cart, { itemId: item.id, name: item.name, unitPriceCents: item.priceCents, quantity: 1 }];
}

/** Sets a line's quantity. Zero or less removes the line; unknown items are ignored. */
export function setQty(cart: Cart, itemId: number, quantity: number): Cart {
  const next = clamp(quantity);
  if (next === 0) {
    return removeItem(cart, itemId);
  }
  return cart.map((line) => (line.itemId === itemId ? { ...line, quantity: next } : line));
}

export function removeItem(cart: Cart, itemId: number): Cart {
  return cart.filter((line) => line.itemId !== itemId);
}

export function cartTotalCents(cart: Cart): number {
  return cart.reduce((sum, line) => sum + line.unitPriceCents * line.quantity, 0);
}

/** Total number of items (sum of quantities). */
export function cartCount(cart: Cart): number {
  return cart.reduce((sum, line) => sum + line.quantity, 0);
}
