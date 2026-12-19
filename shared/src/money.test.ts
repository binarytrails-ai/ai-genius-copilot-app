import { describe, expect, it } from 'vitest';
import { formatCents } from './money.ts';

describe('formatCents', () => {
  it.each([
    [0, '$0.00'],
    [550, '$5.50'],
    [1150, '$11.50'],
    [123456, '$1,234.56'],
  ])('formats %i cents as %s', (cents, expected) => {
    expect(formatCents(cents)).toBe(expected);
  });

  it('rejects fractional cents', () => {
    expect(() => formatCents(5.5)).toThrow(TypeError);
  });
});
