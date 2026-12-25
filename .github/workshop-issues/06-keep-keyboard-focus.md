---
title: Keep keyboard and screen reader users in their place
labels: enhancement, kiosk
---

## Context

The kiosk works by keyboard, but it loses people's place at two points in an order, and the menu headings skip a level. An automated scan finds the heading problem and misses both focus problems, so this needs keyboard testing too.

## Steps to reproduce

1. Add one drink, then use the keyboard to remove it from the order. Focus drops to the page body.
2. Place an order and select "Start a new order". Focus drops to the page body.
3. Check the headings on the menu page. They go from level 1 to level 3.

## Scope / files

- `src/client/src/features/cart/`: focus when a drink is removed
- `src/client/src/pages/Kiosk.tsx`: focus when a new order starts
- `src/client/src/features/menu/MenuGrid.tsx`: heading levels

## Acceptance criteria

- [ ] Removing a drink moves focus to a sensible place in the order, including when it was the last drink
- [ ] Starting a new order moves focus to the start of the menu page
- [ ] Both work in the desktop cart, and removing a drink also works in the mobile bottom sheet
- [ ] Heading levels on the menu page don't skip
- [ ] Focus is always visible, and doesn't move when a customer only changes a quantity
- [ ] The existing cart announcements still work
- [ ] Each focus fix has a test that fails without it
- [ ] `npm test`, `npm run typecheck` and `npm run test:e2e` pass

## Visual notes

Use the `zava-brew-design` skill. The page should look the same apart from the focus ring.

## Out of scope

Colour, layout and wording changes, and the barista board.

## Dependencies

None, but it changes the same menu and cart files as the other kiosk features, so start from an up-to-date `main`.
