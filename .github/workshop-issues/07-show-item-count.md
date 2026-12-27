---
title: Show the number of items in the cart
labels: enhancement, kiosk
---

## Context

Customers can't see at a glance how many drinks are in their order.

## Scope / files

- `src/client/src/features/cart/`: the count in the cart heading and on the small screen cart bar

## Acceptance criteria

- [ ] The cart shows the total quantity of drinks, so two flat whites and one long black count as 3
- [ ] On wider screens the count is in the cart heading
- [ ] In the small screen cart bar the count is on the cart icon or beside it, visible without opening the cart
- [ ] The count updates when a drink is added, removed or its quantity changes
- [ ] An empty cart shows no count
- [ ] The count is available to screen readers as text, such as "3 items"
- [ ] The mobile bottom sheet keeps the accessible name "Your order", without the count

## Out of scope

Changing the quantity controls, the order total and the confirmation.

## Dependencies

None. It changes the same cart files as the other cart issues, so build one at a time.
