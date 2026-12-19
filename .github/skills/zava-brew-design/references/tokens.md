# Zava Brew design tokens

Define these once in `src/client/src/styles/tokens.css` on `:root` and import that file first. Components use only the `--zb-*` custom properties.

The palette is cool neutrals with one deep blue accent. Corners are square everywhere: there are no radius tokens, and components never set `border-radius` (shapes inside SVG illustrations are the only exception).

```css
:root {
  color-scheme: light;

  /* Colour: cool neutrals with one deep blue accent */
  --zb-bg: #F4F6F9;            /* page background */
  --zb-surface: #FCFDFE;       /* cards, cart rail, sheet */
  --zb-line: #E2E7EE;          /* dividers, skeletons, subtle fills */
  --zb-ink: #18212D;           /* primary text, outlines */
  --zb-ink-muted: #4A5565;     /* secondary text */
  --zb-accent: #3B74D9;        /* accents, illustration fills */
  --zb-accent-strong: #1D4FB8; /* primary button fill */
  --zb-on-accent: #FCFDFE;
  --zb-sage: #5F9483;          /* dietary tag accent, tea art */
  --zb-sage-ink: #1E4236;      /* text on sage tints */
  --zb-sky: #7FA6D6;           /* cold drinks art, loyalty highlights */
  --zb-danger: #B3261E;
  --zb-focus: #18212D;         /* focus ring: ink, so it stays distinct from the blue accent */

  /* Derived surfaces */
  --zb-sage-tint: color-mix(in srgb, var(--zb-sage) 35%, var(--zb-bg));
  --zb-ink-hover: color-mix(in srgb, var(--zb-ink) 8%, transparent);
  --zb-accent-hover: color-mix(in srgb, var(--zb-accent-strong) 85%, var(--zb-ink));
  --zb-board-muted: color-mix(in srgb, var(--zb-line) 80%, var(--zb-ink));
  --zb-board-lane: color-mix(in srgb, var(--zb-surface) 8%, var(--zb-ink));
  --zb-sky-tint: color-mix(in srgb, var(--zb-sky) 30%, var(--zb-bg));
  --zb-header-band: color-mix(in srgb, var(--zb-line) 45%, var(--zb-bg));
  --zb-scrim: color-mix(in srgb, var(--zb-ink) 45%, transparent);

  /* Typography */
  --zb-font-display: "Archivo Variable", "Inter", system-ui, sans-serif;
  --zb-display-stretch: 112%;  /* Archivo width axis: slightly wide, crisp headings */
  --zb-display-weight: 700;
  --zb-font-body: "Inter", system-ui, sans-serif;
  --zb-text-xs: 0.8125rem;
  --zb-text-sm: 0.9375rem;
  --zb-text-md: 1.0625rem;
  --zb-text-lg: 1.375rem;
  --zb-text-xl: 1.875rem;
  --zb-text-2xl: 2.5rem;

  /* Spacing (8px scale) */
  --zb-space-1: 0.25rem;
  --zb-space-2: 0.5rem;
  --zb-space-3: 0.75rem;
  --zb-space-4: 1rem;
  --zb-space-6: 1.5rem;
  --zb-space-8: 2rem;
  --zb-space-12: 3rem;


  /* Elevation (cool-tinted, soft). Corners are square everywhere: there are no radius tokens. */
  --zb-shadow-sm: 0 1px 2px rgb(24 33 45 / 0.06), 0 2px 8px rgb(24 33 45 / 0.06);
  --zb-shadow-md: 0 2px 4px rgb(24 33 45 / 0.08), 0 8px 24px rgb(24 33 45 / 0.10);

  /* Motion */
  --zb-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --zb-duration-fast: 150ms;
  --zb-duration-base: 250ms;

  /* Touch */
  --zb-target-min: 44px;
  --zb-target-touch: 48px;
  --zb-target-kiosk: 56px;

  /* Layout */
  --zb-cart-width: 360px;
  --zb-content-max: 1440px;
}

@keyframes zb-rise {
  from { opacity: 0; translate: 0 8px; }
  to   { opacity: 1; translate: 0 0; }
}

@keyframes zb-fade {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

## Text pairings

Measured WCAG contrast ratios:

| Text | Background | Ratio | Use |
|---|---|---|---|
| `--zb-ink` | `--zb-bg` / `--zb-surface` | 15.0 / 15.9 | Body text, headings |
| `--zb-ink-muted` | `--zb-bg` / `--zb-surface` | 7.0 / 7.4 | Secondary text, descriptions |
| `--zb-ink-muted` | `--zb-line` | 6.1 | Disabled button text |
| `--zb-on-accent` | `--zb-accent-strong` | 7.2 | Primary button text |
| `--zb-sage-ink` | `--zb-sage-tint` | 7.2 | Dietary chips |
| `--zb-surface` | `--zb-ink` | 15.9 | Count badges, barista board text |

Verify AA contrast (4.5:1 for body text) for any new pairing before you use it.

## Category illustration colours

| Category | Card tint | Fill | Detail |
|---|---|---|---|
| Coffee | `--zb-line` | `--zb-ink` | `--zb-surface` (saucers, milk), `--zb-line` (foam), `--zb-ink-muted` (crema, steam) |
| Tea | `--zb-sage-tint` | `--zb-sage` | `--zb-surface`, `--zb-line` |
| Cold drinks | `--zb-sky-tint` | `--zb-sky` | `--zb-surface` (ice), `--zb-accent` (straw) |
