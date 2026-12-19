# Loyalty (slot)

Loyalty by AU mobile number (`04xx xxx xxx`), no login. Inert in v0.

## Files to touch

- `app/src/features/loyalty/`: replace `LoyaltySlot` in `index.ts`; add components alongside
- `server/src/routes/loyalty.ts`: new router, plus one line in `server/src/routes/index.ts`
- `server/src/db/`: new migration for loyalty tables
- `shared/src/loyalty.ts`: new types and mobile parsing, plus one export line in `shared/src/index.ts`

## Don't touch

`features/board/`, `features/specials/`, `shared/src/pricing.ts`, and `pages/Kiosk.tsx` (the slot is already placed in the cart rail).
