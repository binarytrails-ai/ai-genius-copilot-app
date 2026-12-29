---
title: Add a Browse Menu button to the empty cart
labels: enhancement, kiosk
---

## Context

The empty cart shows a friendly message but no next step. On a small screen the cart covers the menu, and the only visible way back is the close icon.

## Scope / files

- `src/client/src/features/cart/`: the button in the empty cart

## Acceptance criteria

- [ ] In the mobile bottom sheet, the empty cart shows a "Browse Menu" button under the existing message
- [ ] Selecting it closes the sheet and returns the customer to the menu
- [ ] On wider screens, where the menu is already beside the cart, the button isn't shown
- [ ] A cart with drinks in it doesn't show the button
- [ ] The button works by keyboard and has a touch target of at least 44×44 px

## Out of scope

Changing the empty cart message or illustration, and the close icon.

## Dependencies

None. It changes the same cart files as other kiosk issues, so build one at a time.
