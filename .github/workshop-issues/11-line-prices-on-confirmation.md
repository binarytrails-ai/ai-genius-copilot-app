---
title: Show the price of each drink on the confirmation
labels: enhancement, kiosk
---

## Context

After ordering, customers see their drinks and the total, but not what each drink cost. They can't check how the total was made up.

## Scope / files

- `src/client/src/features/cart/`: the list of drinks on the confirmation

## Acceptance criteria

- [ ] Each drink on the confirmation shows its line price, which is the unit price multiplied by the quantity
- [ ] Two flat whites at $5.20 show as $10.40
- [ ] Prices use the same format as the rest of the kiosk
- [ ] The order total is still shown
- [ ] Prices line up and stay readable on a small screen, including with long drink names
- [ ] Screen readers read each drink's quantity, name and price together

## Out of scope

GST, printed receipts, API changes and prices that change while a customer is ordering.

## Dependencies

None. The milk, size and dine in issues also change the confirmation, so avoid building them at the same time.
