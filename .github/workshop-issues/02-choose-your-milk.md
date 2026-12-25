---
title: Choose your milk
labels: enhancement, kiosk
---

## Context

"Flat white, but on oat" is one of the most common orders in the café, and the kiosk can't take it. This is the first, deliberately small step towards customising drinks.

## Scope / files

- `src/shared/src/`: a milk type, the milk choice on cart lines and order lines, and which drinks take milk
- `src/api/src/db/`: a new numbered migration (never edit a merged one) and the seed data
- `src/api/src/routes/`: return which drinks take milk, then validate and save the choice
- `src/client/src/features/cart/`: the choice on each cart line, and the summary on the confirmation

## Acceptance criteria

- [ ] Drinks made with milk offer full cream, skim, oat, soy and almond on their cart line; full cream is the default
- [ ] Drinks made without milk, such as Long Black, show no milk choice
- [ ] Every milk is free: totals don't change
- [ ] The choice applies to the whole cart line, so two flat whites in one order share the same milk
- [ ] The confirmation shows the chosen milk
- [ ] The API saves the choice with the order line, and rejects an unknown milk or a milk on a drink that doesn't take it, using the existing error shape
- [ ] An order sent without a milk is still accepted
- [ ] The migration works on a new database and on one that already has menu items and orders
- [ ] The choice works by keyboard, has an accessible name that includes the drink, and has touch targets of at least 44×44 px
- [ ] Tests cover the cart logic, the API and the kiosk; `npm test`, `npm run typecheck` and `npm run test:e2e` pass

## Visual notes

Use the `zava-brew-design` skill. The choice must also fit the mobile bottom sheet.

## Out of scope

Milk surcharges, sizes, extras, different milks for the same drink in one order, and the barista board.

## Dependencies

None.
