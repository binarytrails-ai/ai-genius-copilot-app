---
title: Add a friendly page not found screen
labels: enhancement, kiosk
---

## Context

Any address the app doesn't recognise opens the kiosk. Someone who mistypes `/board` as `/bord` sees the customer menu, with no hint that the address is wrong.

## Scope / files

- `src/client/src/App.tsx`: which screen each address opens
- `src/client/src/pages/`: the new screen

## Acceptance criteria

- [ ] `/` still opens the kiosk and `/board` still opens the barista board, with or without a trailing slash
- [ ] Any other address shows a friendly "page not found" screen
- [ ] The screen has a link back to the kiosk
- [ ] The screen has one main heading, and the link works by keyboard and has a touch target of at least 44×44 px
- [ ] If "Give each page its own tab title and add an icon" is already built, the screen has its own tab title

## Out of scope

Adding a routing library, changing the API's not found response, and links to the barista board.

## Dependencies

None.
