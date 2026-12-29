---
title: Choose your drink size
labels: enhancement, kiosk
---

## Context

The café sells drinks in more than one size, and the kiosk can only take one. Customers should be able to pick a size and see what it costs before they order.

## Scope / files

- `src/shared/src/`: a size type, the size on cart lines and order lines, which drinks come in sizes, and pricing
- `src/api/src/db/`: a new numbered migration (never edit a merged one) and the seed data
- `src/api/src/routes/`: return the sizes and prices, then validate and save the choice
- `src/client/src/features/cart/`: the choice on each cart line, and the summary on the confirmation

## Acceptance criteria

- [ ] Drinks that come in sizes offer Small, Regular and Large on their cart line, with Regular selected by default
- [ ] Regular costs the current menu price, Small is 50c less and Large is 80c more, in integer cents
- [ ] Short Black, Macchiato, Long Macchiato, Piccolo, Magic, Babyccino, English Breakfast, Peppermint Tea and Green Tea show no size choice. Every other drink comes in sizes
- [ ] Changing the size updates the line price and the order total
- [ ] The choice applies to the whole cart line, so two flat whites in one order share the same size
- [ ] The confirmation shows the chosen size
- [ ] The server works out the price from the item and size, and saves the size and price with the order line
- [ ] Using the existing error shape, the API rejects an unknown size, a size on a drink without sizes, and a missing size on a drink with them
- [ ] The migration works on a new database; existing local data doesn't need to be kept (`npm run db:reset`)
- [ ] The choice works by keyboard and in the mobile bottom sheet, has an accessible name that includes the drink, and has touch targets of at least 44×44 px

## Out of scope

Different sizes of the same drink in one order, milk surcharges, extras and the barista board.

## Dependencies

None. It changes the same cart files as other kiosk issues, so build one at a time.
