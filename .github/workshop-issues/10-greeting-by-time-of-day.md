---
title: Greet customers by time of day
labels: enhancement, kiosk
---

## Context

The kiosk shows the same welcome all day. A greeting that fits the time of day would feel more like being served by a person.

## Scope / files

- `src/shared/src/`: which greeting goes with which time
- `src/client/src/pages/Kiosk.tsx`: the greeting above the menu heading

## Acceptance criteria

- [ ] The kiosk shows "Good morning" before 12 pm, "Good afternoon" from 12 pm and "Good evening" from 5 pm
- [ ] The greeting uses the kiosk's local time
- [ ] The greeting changes by itself while the kiosk stays open, without a page reload
- [ ] The change doesn't move keyboard focus, clear the cart or interrupt screen reader users
- [ ] The existing menu heading stays as the page's main heading

## Out of scope

Greeting customers by name, opening hours, public holidays and the barista board.

## Dependencies

None.
