---
title: Add custom instructions to a drink
labels: enhancement, kiosk
---

## Context

Customers often ask for something the menu doesn't list, such as "extra hot" or "no chocolate on top". The kiosk has nowhere to say so.

## Scope / files

- `src/shared/src/`: the instructions on cart lines and order lines, and the length limit
- `src/api/src/db/migrations/`: a new numbered migration
- `src/api/src/routes/orders.ts`: validate and save the instructions
- `src/client/src/features/cart/`: the text field on each cart line, and the summary on the confirmation

## Acceptance criteria

- [ ] Each drink in the cart has an "Add instructions" option that opens a text field
- [ ] Instructions are optional, and customers can edit or remove them before ordering
- [ ] Instructions can be up to 100 characters, and the customer can see how many are left
- [ ] The instructions apply to the whole cart line, so two flat whites in one order share the same instructions
- [ ] Changing the quantity keeps the instructions, and removing the drink removes them
- [ ] Instructions don't change the price
- [ ] The confirmation shows the instructions under the drink they belong to
- [ ] The API saves the instructions with the order line, treats blank text as no instructions, and rejects text over the limit using the existing error shape
- [ ] Instructions are displayed as plain text, never interpreted as HTML
- [ ] The migration works on a new database; existing local data doesn't need to be kept (`npm run db:reset`)
- [ ] The field works by keyboard and in the mobile bottom sheet, has an accessible name that includes the drink, and has touch targets of at least 44×44 px

## Out of scope

Preset options, paid extras, instructions for the whole order, understanding what the customer typed, and the barista board.

## Dependencies

None, but it changes the same cart and order files as the milk, size and dine in issues, so build one at a time.
