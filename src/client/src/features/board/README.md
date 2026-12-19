# Board (slot)

Live barista board: orders appear and move through statuses. Inert in v0.

## Files to touch

- `src/client/src/features/board/`: replace `BoardSlot` in `index.ts`; add components alongside
- `src/api/src/routes/board.ts`: new router (queue and Server-Sent Events), plus one line in `src/api/src/routes/index.ts`
- `src/shared/src/types.ts`: widen `OrderStatus`; `src/shared/src/api.ts`: board response types

## Don't touch

`features/loyalty/`, `features/specials/`, `src/shared/src/pricing.ts`, and `pages/Board.tsx` (the slot is already placed in `<main>`).
