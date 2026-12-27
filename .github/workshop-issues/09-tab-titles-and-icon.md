---
title: Give each page its own tab title and add an icon
labels: enhancement, kiosk, board
---

## Context

The kiosk and the barista board have the same browser tab title, "Zava Brew · Order here", and neither has an icon. With both open, staff can't tell the tabs apart.

## Scope / files

- `src/client/index.html`: the default title and the icon link
- `src/client/public/`: the icon file (new folder)
- `src/client/src/pages/`: the barista board title, and the page not found title if that screen exists

## Acceptance criteria

- [ ] The kiosk tab keeps its current title
- [ ] The barista board tab has its own title that includes "Barista board"
- [ ] If "Add a friendly page not found screen" is already built, that screen has its own title too
- [ ] Both tabs show a Zava Brew icon based on the existing cup mark
- [ ] The icon is an SVG file served by the app, not loaded from another site
- [ ] The icon uses fixed colours, because the cup mark's CSS variables don't work in a standalone SVG file
- [ ] The icon is easy to recognise at 16×16 px on light and dark browser tabs

## Out of scope

Showing order counts in the title, home screen icons and changes to the page headings.

## Dependencies

None.
