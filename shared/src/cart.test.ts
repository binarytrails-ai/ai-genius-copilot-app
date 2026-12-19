import { describe, expect, it } from 'vitest';
import { addItem, cartCount, cartTotalCents, MAX_LINE_QUANTITY, removeItem, setQty, type Cart } from './cart.ts';

const flatWhite = { id: 1, name: 'Flat white', priceCents: 550 };
const chai = { id: 2, name: 'Chai latte', priceCents: 600 };

describe('addItem', () => {
  it('adds a new line with quantity 1', () => {
    expect(addItem([], flatWhite)).toEqual([{ itemId: 1, name: 'Flat white', unitPriceCents: 550, quantity: 1 }]);
  });

  it('increments an existing line instead of duplicating it', () => {
    const cart = addItem(addItem([], flatWhite), flatWhite);
    expect(cart).toHaveLength(1);
    expect(cart[0]?.quantity).toBe(2);
  });

  it('caps the quantity at the per-line maximum', () => {
    let cart: Cart = [];
    for (let i = 0; i < MAX_LINE_QUANTITY + 3; i++) cart = addItem(cart, flatWhite);
    expect(cart[0]?.quantity).toBe(MAX_LINE_QUANTITY);
  });

  it('does not mutate the original cart', () => {
    const cart: Cart = Object.freeze([]);
    expect(addItem(cart, flatWhite)).not.toBe(cart);
    expect(cart).toEqual([]);
  });
});

describe('setQty', () => {
  const cart = addItem(addItem([], flatWhite), chai);

  it('updates the quantity of one line', () => {
    expect(setQty(cart, 1, 3).map((l) => l.quantity)).toEqual([3, 1]);
  });

  it('removes the line at 0', () => {
    expect(setQty(cart, 1, 0).map((l) => l.itemId)).toEqual([2]);
  });

  it('never goes negative', () => {
    expect(setQty(cart, 1, -4).map((l) => l.itemId)).toEqual([2]);
  });

  it('clamps to the maximum and truncates fractions', () => {
    expect(setQty(cart, 1, 99)[0]?.quantity).toBe(MAX_LINE_QUANTITY);
    expect(setQty(cart, 1, 2.9)[0]?.quantity).toBe(2);
  });

  it('treats NaN as removal and ignores unknown items', () => {
    expect(setQty(cart, 1, Number.NaN)).toHaveLength(1);
    expect(setQty(cart, 99, 3)).toEqual(cart);
  });
});

describe('removeItem', () => {
  it('removes only the matching line', () => {
    const cart = addItem(addItem([], flatWhite), chai);
    expect(removeItem(cart, 2).map((l) => l.itemId)).toEqual([1]);
  });

  it('is a no-op for an unknown item', () => {
    const cart = addItem([], flatWhite);
    expect(removeItem(cart, 9)).toEqual(cart);
  });
});

describe('cartTotalCents and cartCount', () => {
  it('are zero for an empty cart', () => {
    expect(cartTotalCents([])).toBe(0);
    expect(cartCount([])).toBe(0);
  });

  it('sum price x quantity in integer cents, and quantities', () => {
    const cart = setQty(addItem(addItem([], flatWhite), chai), 1, 3);
    expect(cartTotalCents(cart)).toBe(3 * 550 + 600);
    expect(cartCount(cart)).toBe(4);
  });
});
