import { describe, expect, it } from 'vitest';
import { applyRules, priceOrder } from './pricing.ts';
import type { MenuItem } from './types.ts';

const item = (id: number, priceCents: number): MenuItem => ({
  id,
  name: `Item ${id}`,
  category: 'coffee',
  description: '',
  priceCents,
  available: true,
});
const menu = [item(1, 520), item(2, 650)];

describe('priceOrder', () => {
  it('prices a single line', () => {
    expect(priceOrder([{ itemId: 1, quantity: 1 }], menu)).toEqual({
      lines: [{ itemId: 1, quantity: 1, unitPriceCents: 520, lineTotalCents: 520 }],
      totalCents: 520,
    });
  });

  it('multiplies by quantity and sums lines', () => {
    const result = priceOrder(
      [
        { itemId: 1, quantity: 2 },
        { itemId: 2, quantity: 3 },
      ],
      menu,
    );
    expect(result.lines.map((l) => l.lineTotalCents)).toEqual([1040, 1950]);
    expect(result.totalCents).toBe(2990);
  });

  it('returns zero for no lines', () => {
    expect(priceOrder([], menu)).toEqual({ lines: [], totalCents: 0 });
  });

  it('throws for an unknown item', () => {
    expect(() => priceOrder([{ itemId: 99, quantity: 1 }], menu)).toThrow('99');
  });
});

describe('applyRules', () => {
  const order = priceOrder([{ itemId: 1, quantity: 2 }], menu);

  it('returns the order unchanged with no rules', () => {
    expect(applyRules(order, [])).toEqual(order);
    expect(applyRules(order)).toEqual(order);
  });

  it('applies rules in sequence', () => {
    const minus = (id: string, cents: number) => ({
      id,
      apply: (o: typeof order) => ({ ...o, totalCents: o.totalCents - cents }),
    });
    expect(applyRules(order, [minus('a', 100), minus('b', 40)]).totalCents).toBe(order.totalCents - 140);
  });
});
