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
- `src/client/src/pages/Kiosk.tsx`: pass the choice to the confirmation
- `e2e/`: choose an option in the existing order journeys

## Acceptance criteria

- [ ] The cart asks for "Dine in" or "Takeaway" once per order
- [ ] Neither option is preselected. If the customer tries to place an order without choosing, show a clear validation message
- [ ] The choice is saved with the order and shown on the confirmation
- [ ] Starting a new order clears the choice
- [ ] The API rejects a missing or unknown value using the existing error shape
- [ ] The migration works on a new database; existing local data doesn't need to be kept (`npm run db:reset`)
- [ ] The choice works by keyboard and in the mobile bottom sheet

## Out of scope

Table numbers, packaging charges and the barista board.

## Dependencies

None. It changes the same cart files as other kiosk issues, so build one at a time.
