import type { CSSProperties, SVGProps } from 'react';

type IllustrationProps = SVGProps<SVGSVGElement>;

const fill = (token: string): CSSProperties => ({ fill: `var(--zb-illo-${token}, var(--zb-${token}))` });
const stroke = (token: string): CSSProperties => ({ stroke: `var(--zb-illo-${token}, var(--zb-${token}))` });

function Frame({ children, ...props }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      width="96"
      height="96"
      aria-hidden="true"
      focusable="false"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** A latte cup on a saucer. */
export function CoffeeIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="78" rx="34" ry="6" style={fill('oat')} />
      <path d="M20 36h52v18a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22V36Z" style={fill('espresso')} />
      <path d="M72 42h4a8 8 0 0 1 0 16h-5" fill="none" strokeWidth="5" style={stroke('espresso')} />
      <ellipse cx="46" cy="36" rx="26" ry="5" style={fill('oat')} />
      <path d="M40 35c2-3 10-3 12 0" fill="none" strokeWidth="2.5" style={stroke('mocha')} />
      <path d="M38 14c-3 4 3 7 0 12M52 12c-3 4 3 7 0 12" fill="none" strokeWidth="3" style={stroke('oat')} />
    </Frame>
  );
}

/** A teapot with a leaf. */
export function TeaIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M22 44a26 26 0 0 0 52 0Z" style={fill('sage')} />
      <path d="M74 50c8-2 12-10 12-16" fill="none" strokeWidth="5" style={stroke('sage')} />
      <path d="M22 50a8 8 0 0 1 0-12" fill="none" strokeWidth="5" style={stroke('sage')} />
      <rect x="30" y="34" width="36" height="8" rx="4" style={fill('sage')} />
      <circle cx="48" cy="28" r="5" style={fill('sage')} />
      <path d="M40 58c4-8 14-10 18-8-2 8-12 12-18 8Z" style={fill('cream-raised')} />
      <ellipse cx="48" cy="84" rx="28" ry="4" style={fill('oat')} />
    </Frame>
  );
}

/** An iced drink in a tall glass with a straw. */
export function ColdIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M58 6 52 26" fill="none" strokeWidth="4" style={stroke('terracotta')} />
      <path d="M26 24h44l-5 58a6 6 0 0 1-6 5H37a6 6 0 0 1-6-5L26 24Z" style={fill('honey')} />
      <rect x="34" y="36" width="12" height="12" rx="3" style={fill('cream-raised')} />
      <rect x="50" y="46" width="12" height="12" rx="3" style={fill('cream-raised')} />
      <rect x="38" y="58" width="11" height="11" rx="3" style={fill('cream-raised')} />
      <ellipse cx="48" cy="90" rx="24" ry="3" style={fill('oat')} />
    </Frame>
  );
}

/** A croissant. */
export function FoodIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="48" cy="78" rx="36" ry="6" style={fill('oat')} />
      <path d="M12 62c4-18 18-30 36-30s32 12 36 30c-8 6-20 4-24-2-4 6-20 6-24 0-4 6-16 8-24 2Z" style={fill('terracotta')} />
      <path d="M36 38l4 20M48 34v26M60 38l-4 20" fill="none" strokeWidth="3.5" style={stroke('honey')} />
    </Frame>
  );
}

export const categoryIllustrations = {
  coffee: CoffeeIllustration,
  tea: TeaIllustration,
  cold: ColdIllustration,
  food: FoodIllustration,
} as const;

export type IllustratedCategory = keyof typeof categoryIllustrations;
