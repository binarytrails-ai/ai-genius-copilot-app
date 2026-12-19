# Board (slot)

Live barista board: orders appear and move through statuses. Inert in v0.

## Files to touch

- `app/src/features/board/`: replace `BoardSlot` in `index.ts`; add components alongside
- `server/src/routes/board.ts`: new router (queue and Server-Sent Events), plus one line in `server/src/routes/index.ts`
- `shared/src/types.ts`: widen `OrderStatus`; `shared/src/api.ts`: board response types

## Don't touch

`features/loyalty/`, `features/specials/`, `shared/src/pricing.ts`, and `pages/Board.tsx` (the slot is already placed in `<main>`).
