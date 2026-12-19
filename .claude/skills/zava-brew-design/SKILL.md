---
name: zava-brew-design
description: Visual design system for the Zava Brew coffee kiosk and barista board. Use for any UI, layout, styling, colour, typography, illustration, icon or animation work in src/client/, including new components, screens, loading/empty/error states and visual polish.
---

# Zava Brew design system

The kiosk should feel **calm, crisp and modern**: cool off-white surfaces, slate ink, one deep blue accent, square corners, generous space and friendly illustrations. It runs on a large touch screen in a busy shop, so clarity beats decoration.

Exact token values are in [references/tokens.md](references/tokens.md). Use the tokens; never hard-code a colour or shadow in a component, and never round a corner.

## Principles

1. **Food first.** Menu cards lead with the illustration and the drink name. The price is clear but secondary.
2. **One accent.** Blue (`--zb-accent-strong`) marks the primary action on screen (Add, Place order). Everything else is ink on cool neutrals.
3. **Touch sized.** Hit targets are at least 44×44 px, ideally 56 px for kiosk buttons. Leave 8 px or more between adjacent targets.
4. **Calm motion.** Motion confirms an action (item added, order placed); it never loops for attention.
5. **Offline by default.** No remote assets of any kind.

## Layout

- **Kiosk (`/`):** a header with the wordmark, then two columns: the menu (category tabs + card grid) on the left, and a sticky cart rail on the right (about 360 px). Below 900 px wide, the cart becomes a bottom sheet.
- Use CSS grid with `repeat(auto-fill, minmax(220px, 1fr))` for the menu grid, and container queries for card internals so cards adapt to their column, not the viewport.
- **Barista board (`/board`):** a high-contrast lane view (New, Making, Ready) readable from 2 m away. It uses larger type and the same tokens.

## Typography

- Headings, the wordmark, totals and order numbers use **Archivo** (a crisp grotesque) at `--zb-display-weight` (700) and `--zb-display-stretch` (112%, slightly wide, using its width axis). Body and UI text use **Inter**. Both load from `@fontsource*` packages imported in `src/client/src/main.tsx` (`@fontsource-variable/archivo/wdth.css`, `@fontsource/inter`), never from Google Fonts.
- Don't bring back soft or warm display serifs such as Fraunces: they fight the square, cool look.
- Use the type scale in the tokens file. Prices use `font-variant-numeric: tabular-nums` so columns line up.

## Illustration and icons

- Each menu item has a simple **inline SVG illustration** (cup, glass, pastry) in `src/client/src/illustrations/`, drawn with the palette tokens and `currentColor` where practical.
- Use a flat style: two or three fills, no gradients, rounded line caps.
- UI icons (plus, minus, cart, close) are small inline SVG components with `aria-hidden="true"`. The control that contains them carries the accessible name; icon-only buttons need an `aria-label`.
- Icons need at least 3:1 contrast against their background.
- Never use emoji as icons, and never use photos or remote images.

## Components

Build these once in `src/client/src/components/ui/` and reuse them:

| Component | Notes |
|---|---|
| `Button` | Square. Variants `primary` (blue), `secondary` (ink outline) and `ghost`. Visible `:focus-visible` ring using `--zb-focus`. |
| `Card` | `--zb-surface`, square corners, `--zb-shadow-sm`; lifts to `--zb-shadow-md` on hover only on devices with `(hover: hover)`. |
| `Chip` | Dietary and attribute tags (V, GF, DF, Oat). Square; sage tint for dietary tags. |
| `QuantityStepper` | A − / count / + group. The count is announced to screen readers through an `aria-live="polite"` region. |

## States

Every data-driven view designs all four states: **loading** (skeleton cards, not spinners), **empty** (a friendly illustration and one line of copy), **error** (a plain explanation and a Retry button) and **loaded**.

## Motion

- Animate only `opacity` and `transform` (or `translate` / `scale`), so motion stays on the compositor.
- Durations: 150 ms for feedback, 250 ms for entrances. Use the `--zb-ease-out` token.
- Default to the static state and opt in to movement:

  ```css
  .menu-card {
    @media (prefers-reduced-motion: no-preference) {
      animation: zb-rise 250ms var(--zb-ease-out) both;
      animation-delay: calc(var(--i, 0) * 30ms);
    }
  }
  ```

- For elements that appear (a toast, a cart line), prefer `@starting-style` with a transition over a keyframe animation.
- Don't globally zero out animation durations; handle reduced motion per rule. Keep colour transitions on buttons enabled.
- When an animation is turned off, the element must still end in its final, visible state.
- Nothing flashes more than three times per second.

## Copy

- Use en-AU spelling (colour, flavour, favourite).
- Write in a friendly, short voice: "Add to order", "Your order", "Order #42 is on its way to the barista".
- Show prices as `$5.50`, formatted from integer cents with `Intl.NumberFormat('en-AU', …)`.

## Avoid

- Warm palettes (cream, browns, terracotta) and rounded or pill-shaped corners: the look is cool and square.
- The generic AI-app look: purple or blue gradients, glassmorphism, neon glows, oversized drop shadows.
- Pure black (`#000`) text or pure white (`#fff`) backgrounds. Use `--zb-ink` and `--zb-bg` / `--zb-surface`.
- Centred walls of text, tiny grey labels, and placeholder Lorem ipsum.
- Libraries for things CSS can do (animation libraries, CSS-in-JS runtimes, icon fonts).

## Before you finish

- [ ] Only tokens are used (no stray hex values in components), and no `border-radius` anywhere
- [ ] Keyboard-only walkthrough works, and focus is always visible
- [ ] Text contrast is AA or better against its actual background
- [ ] The view looks right at 1280 px and at 768 px wide
- [ ] With reduced motion turned on, nothing moves and nothing is left hidden
- [ ] A screenshot is attached to the PR
