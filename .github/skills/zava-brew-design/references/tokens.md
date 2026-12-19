# Zava Brew design tokens

Define these once in `app/src/styles/tokens.css` on `:root` and import that file first. Components use only the `--zb-*` custom properties.

```css
:root {
  color-scheme: light;

  /* Colour */
  --zb-cream: #FBF6EE;        /* page background */
  --zb-cream-raised: #FFFDF9; /* cards, cart rail */
  --zb-oat: #EFE4D3;          /* dividers, skeletons, subtle fills */
  --zb-espresso: #3B2418;     /* primary text, outlines */
  --zb-mocha: #6B4A3A;        /* secondary text */
  --zb-terracotta: #C8553D;   /* accents, illustration fills */
  --zb-terracotta-strong: #A8432E; /* primary button fill */
  --zb-on-terracotta: #FFFDF9;
  --zb-sage: #7A9E7E;         /* dietary tag accent */
  --zb-sage-ink: #2F4A33;     /* text on sage tints */
  --zb-honey: #E0A458;        /* highlights, loyalty stamps */
  --zb-danger: #B3261E;
  --zb-focus: #1F6FEB;        /* focus ring, distinct from the accent */

  /* Typography */
  --zb-font-display: "Fraunces", Georgia, serif;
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

  /* Shape */
  --zb-radius-sm: 8px;
  --zb-radius-md: 14px;
  --zb-radius-lg: 20px;
  --zb-radius-pill: 999px;

  /* Elevation (warm-tinted, soft) */
  --zb-shadow-sm: 0 1px 2px rgb(59 36 24 / 0.06), 0 2px 8px rgb(59 36 24 / 0.06);
  --zb-shadow-md: 0 2px 4px rgb(59 36 24 / 0.08), 0 8px 24px rgb(59 36 24 / 0.10);

  /* Motion */
  --zb-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --zb-duration-fast: 150ms;
  --zb-duration-base: 250ms;

  /* Touch */
  --zb-target-min: 44px;
  --zb-target-kiosk: 56px;
}

@keyframes zb-rise {
  from { opacity: 0; translate: 0 8px; }
  to   { opacity: 1; translate: 0 0; }
}
```

## Text pairings

| Text | Background | Use |
|---|---|---|
| `--zb-espresso` | `--zb-cream` / `--zb-cream-raised` | Body text, headings |
| `--zb-mocha` | `--zb-cream` | Secondary text, descriptions |
| `--zb-on-terracotta` | `--zb-terracotta-strong` | Primary button text |
| `--zb-sage-ink` | `--zb-sage` mixed ~35% into cream | Dietary chips |

Verify WCAG AA contrast (4.5:1 for body text) for any pairing before you use it, including these.

## Category illustration colours

| Category | Fill | Detail |
|---|---|---|
| Coffee | `--zb-espresso` | `--zb-oat` (crema, cup) |
| Tea | `--zb-sage` | `--zb-cream-raised` |
| Cold drinks | `--zb-honey` | `--zb-cream-raised` |
| Food | `--zb-terracotta` | `--zb-honey` |
