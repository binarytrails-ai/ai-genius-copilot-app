# Specials (slot)

Daily specials and pricing rules (for example combo or happy-hour discounts). Inert in v0.

## Files to touch

- `app/src/features/specials/`: replace `SpecialsSlot` in `index.ts`; add components alongside
- `shared/src/pricing.ts`: implement `PricingRule`s and pass them to `applyRules`; tests in `shared/src/pricing.test.ts`
- `server/src/routes/orders.ts`: call `applyRules` when pricing an order (the server stays the source of truth)

## Don't touch

`features/loyalty/`, `features/board/`, and `pages/Kiosk.tsx` (the slot is already placed above the menu).
