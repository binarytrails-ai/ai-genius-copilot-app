---
title: Add a clear cart button
labels: enhancement, kiosk
---

## Context

To start an order again, customers have to remove every drink one at a time.

## Scope / files

- `src/client/src/features/cart/`: the button and the confirmation prompt

## Acceptance criteria

- [ ] A cart with drinks in it shows a "Clear cart" button; an empty cart doesn't
- [ ] Selecting it opens a confirmation prompt before anything is removed
- [ ] Confirming empties the cart and resets the total to $0.00
- [ ] Screen readers announce that the cart is empty after it's cleared
- [ ] Cancelling, or pressing Escape, leaves the cart unchanged
- [ ] The button is unavailable while an order is being submitted
- [ ] The button and prompt work by keyboard and in the mobile bottom sheet, focus stays somewhere sensible when the prompt closes, and touch targets are at least 44×44 px

## Out of scope

Undo, removing a single line and clearing the cart automatically after a period of inactivity.

## Dependencies

None. It changes the same cart files as the other cart issues, so build one at a time.
