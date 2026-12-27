---
title: Add an order review step
labels: enhancement, kiosk
---

## Context

Tapping the order button sends the order straight away. Customers should get a chance to check their selections, and change their mind, before it reaches the barista.

## Scope / files

- `src/client/src/features/cart/`: the review step and the confirm and back actions
- `src/client/src/pages/`: how the kiosk moves between the cart, the review and the confirmation

## Acceptance criteria

- [ ] Ordering from the cart opens a review step, and nothing is sent to the API yet
- [ ] The review lists each drink with its quantity and line price, any choices made for it, any choice made for the whole order, such as dine in or takeaway, and the order total
- [ ] "Confirm" places the order and shows the confirmation
- [ ] "Back" returns to the menu and cart with the order unchanged
- [ ] While an order is being submitted, the Confirm button is disabled, and confirming twice in a row places only one order
- [ ] If placing the order fails, the review step shows a clear error and keeps the order and its choices, and the customer can try again or go back
- [ ] The step works by keyboard and in the mobile bottom sheet, moves focus into the review and back again, and has touch targets of at least 44×44 px
- [ ] Any animation respects `prefers-reduced-motion`

## Out of scope

Payment, editing quantities on the review step, API changes and the barista board.

## Dependencies

None. It changes the same cart files as the milk, size and dine in issues, so build one at a time. If any of those land first, the review shows their choices.
