---
title: Ask whether the order is dine in or takeaway
labels: enhancement, kiosk
---

## Context

The café needs to know whether to reach for a ceramic cup or a takeaway cup before it starts making the order.

## Scope / files

- `src/shared/src/`: the order type and the API types
- `src/api/src/db/migrations/`: a new numbered migration
- `src/api/src/routes/orders.ts`: validate and save the choice
- `src/client/src/features/cart/`: the choice in the cart and on the confirmation

## Acceptance criteria

- [ ] The cart asks for "Dine in" or "Takeaway" once per order
- [ ] Neither is preselected, and the customer gets a clear message if they place the order without choosing
- [ ] The choice is saved with the order and shown on the confirmation
- [ ] Starting a new order clears the choice
- [ ] The API rejects an unknown value using the existing error shape
- [ ] Orders already in the database still work after the migration
- [ ] The choice works by keyboard and in the mobile bottom sheet
- [ ] Tests cover the API and the kiosk; `npm test`, `npm run typecheck` and `npm run test:e2e` pass

## Visual notes

Use the `zava-brew-design` skill.

## Out of scope

Table numbers, packaging charges and the barista board.

## Dependencies

None, but it changes the same cart and order files as "Choose your milk", so build one after the other.
