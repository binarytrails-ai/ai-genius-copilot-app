# Loyalty (slot)

Loyalty by AU mobile number (`04xx xxx xxx`), no login. Inert in v0.

## Files to touch

- `src/client/src/features/loyalty/`: replace `LoyaltySlot` in `index.ts`; add components alongside
- `src/api/src/routes/loyalty.ts`: new router, plus one line in `src/api/src/routes/index.ts`
- `src/api/src/db/`: new migration for loyalty tables
- `src/shared/src/loyalty.ts`: new types and mobile parsing, plus one export line in `src/shared/src/index.ts`

## Don't touch

`features/board/`, `features/specials/`, `src/shared/src/pricing.ts`, and `pages/Kiosk.tsx` (the slot is already placed in the cart rail).
