---
title: Add a "Surprise me" button
labels: enhancement, kiosk
---

## Context

Some customers get to the front and freeze. One tap should pick a drink for them and keep the queue moving.

## Scope / files

- `src/shared/src/`: a pure function that picks a drink. Pass the random source in so tests are predictable.
- `src/client/src/features/menu/`: the button
- Client only. No runtime AI: this is a random pick.

## Acceptance criteria

- [ ] A "Surprise me" button near the menu adds one available drink to the order
- [ ] The customer can see which drink was picked, and it's announced to screen readers
- [ ] The same drink isn't picked twice in a row when there's more than one to choose from
- [ ] The customer can remove the drink with the existing cart controls
- [ ] Any animation respects `prefers-reduced-motion`
- [ ] Unit tests cover the pick, including a menu with one drink and an empty menu; a component test covers the button
- [ ] `npm test` and `npm run typecheck` pass

## Visual notes

Use the `zava-brew-design` skill. It should feel playful without competing with "Place order".

## Out of scope

Recommendations based on time, weather or past orders.

## Dependencies

None.
