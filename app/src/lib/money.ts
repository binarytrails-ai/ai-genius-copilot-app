const aud = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });

/** Formats integer cents as AUD, e.g. 550 → "$5.50". Moves to shared/ once the scaffold lands. */
export function formatCents(cents: number): string {
  if (!Number.isInteger(cents)) {
    throw new TypeError(`Price must be integer cents, got ${cents}`);
  }
  return aud.format(cents / 100);
}
