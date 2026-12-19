import type { CSSProperties, JSX, SVGProps } from 'react';
import type { MenuCategory, MenuItem } from '@zava-brew/shared';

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
      <ellipse cx="46" cy="78" rx="34" ry="6" style={fill('surface')} />
      <path d="M20 36h52v18a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22V36Z" style={fill('ink')} />
      <path d="M72 42h4a8 8 0 0 1 0 16h-5" fill="none" strokeWidth="5" style={stroke('ink')} />
      <ellipse cx="46" cy="36" rx="26" ry="5" style={fill('surface')} />
      <path d="M40 35c2-3 10-3 12 0" fill="none" strokeWidth="2.5" style={stroke('ink-muted')} />
      <path d="M38 14c-3 4 3 7 0 12M52 12c-3 4 3 7 0 12" fill="none" strokeWidth="3" style={stroke('ink-muted')} />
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
      <path d="M40 58c4-8 14-10 18-8-2 8-12 12-18 8Z" style={fill('surface')} />
      <ellipse cx="48" cy="84" rx="28" ry="4" style={fill('line')} />
    </Frame>
  );
}

/** An iced drink in a tall glass with a straw. */
export function ColdIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M58 6 52 26" fill="none" strokeWidth="4" style={stroke('accent')} />
      <path d="M26 24h44l-5 58a6 6 0 0 1-6 5H37a6 6 0 0 1-6-5L26 24Z" style={fill('sky')} />
      <rect x="34" y="36" width="12" height="12" rx="3" style={fill('surface')} />
      <rect x="50" y="46" width="12" height="12" rx="3" style={fill('surface')} />
      <rect x="38" y="58" width="11" height="11" rx="3" style={fill('surface')} />
      <ellipse cx="48" cy="90" rx="24" ry="3" style={fill('line')} />
    </Frame>
  );
}

/* Item illustrations. Coffee art sits on the accent tint: cups are accent, coffee is ink, saucers and milk use surface. */

/** A flat white: low, wide cup with a heart in the crema. */
export function FlatWhiteIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="78" rx="36" ry="6" style={fill('surface')} />
      <path d="M18 46h56v8a22 20 0 0 1-22 20H40a22 20 0 0 1-22-20v-8Z" style={fill('ink')} />
      <path d="M74 50h3a7 7 0 0 1 0 14h-5" fill="none" strokeWidth="5" style={stroke('ink')} />
      <ellipse cx="46" cy="46" rx="28" ry="5" style={fill('surface')} />
      <path d="M42 45.2c0-2.2 3.2-2.8 4-.4.8-2.4 4-1.8 4 .4 0 2-3 3.4-4 4.2-1-.8-4-2.2-4-4.2Z" style={fill('ink-muted')} />
      <path d="M40 22c-3 4 3 7 0 12M52 20c-3 4 3 7 0 12" fill="none" strokeWidth="3" style={stroke('ink-muted')} />
    </Frame>
  );
}

/** A latte: tall glass with espresso settling under the milk. */
export function LatteIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="48" cy="86" rx="26" ry="4" style={fill('surface')} />
      <path d="M30 18h36l-3.5 61a5 5 0 0 1-5 4.6h-19a5 5 0 0 1-5-4.6L30 18Z" style={fill('surface')} />
      <path d="M32.3 52h31.4l-.6 10H32.9l-.6-10Z" style={fill('ink-muted')} />
      <path d="M32.9 62h30.2l-1 17a5 5 0 0 1-5 4.6h-19a5 5 0 0 1-5-4.6l-.2-17Z" style={fill('ink')} />
      <path d="M30 18h36l-.6 9H30.6l-.6-9Z" style={fill('line')} />
    </Frame>
  );
}

/** A cappuccino: a dome of foam dusted with chocolate. */
export function CappuccinoIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="78" rx="34" ry="6" style={fill('surface')} />
      <path d="M20 40h52v14a22 22 0 0 1-22 22h-8a22 22 0 0 1-22-22V40Z" style={fill('ink')} />
      <path d="M72 46h4a8 8 0 0 1 0 16h-5" fill="none" strokeWidth="5" style={stroke('ink')} />
      <path d="M18 41a28 14 0 0 1 56 0Z" style={fill('surface')} />
      <circle cx="38" cy="34" r="1.8" style={fill('ink-muted')} />
      <circle cx="47" cy="31" r="1.8" style={fill('ink-muted')} />
      <circle cx="55" cy="35" r="1.8" style={fill('ink-muted')} />
      <circle cx="45" cy="37" r="1.8" style={fill('ink-muted')} />
    </Frame>
  );
}

/** A long black: a full cup with dark crema and steam. */
export function LongBlackIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="80" rx="32" ry="6" style={fill('surface')} />
      <path d="M22 34h48v22a20 22 0 0 1-20 22h-8a20 22 0 0 1-20-22V34Z" style={fill('ink')} />
      <path d="M70 40h4a8 8 0 0 1 0 16h-5" fill="none" strokeWidth="5" style={stroke('ink')} />
      <ellipse cx="46" cy="34" rx="24" ry="5" style={fill('ink-muted')} />
      <path d="M38 10c-3 4 3 7 0 12M48 8c-3 4 3 7 0 12M58 10c-3 4 3 7 0 12" fill="none" strokeWidth="3" style={stroke('ink-muted')} />
    </Frame>
  );
}

/** A piccolo: a small glass, short and strong. */
export function PiccoloIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="48" cy="80" rx="24" ry="4.5" style={fill('surface')} />
      <path d="M36 38h24l-2.2 36a4 4 0 0 1-4 3.8H42.2a4 4 0 0 1-4-3.8L36 38Z" style={fill('surface')} />
      <path d="M37.2 58h21.6l-1 16a4 4 0 0 1-4 3.8H42.2a4 4 0 0 1-4-3.8l-1-16Z" style={fill('ink')} />
      <path d="M36 38h24l-.4 6H36.4l-.4-6Z" style={fill('line')} />
      <path d="M44 18c-3 4 3 7 0 12M52 16c-3 4 3 7 0 12" fill="none" strokeWidth="3" style={stroke('ink-muted')} />
    </Frame>
  );
}

/** A chai latte: a sage mug with a cinnamon stick. */
export function ChaiIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="82" rx="30" ry="5" style={fill('line')} />
      <path d="M58 14 50 40" fill="none" strokeWidth="5" style={stroke('sky')} />
      <path d="M24 36h44v28a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14V36Z" style={fill('sage')} />
      <path d="M68 42h3a8 8 0 0 1 0 16h-4" fill="none" strokeWidth="5" style={stroke('sage')} />
      <ellipse cx="46" cy="36" rx="22" ry="4.5" style={fill('surface')} />
    </Frame>
  );
}

/** A hot chocolate: a sage mug topped with marshmallows. */
export function HotChocolateIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="82" rx="30" ry="5" style={fill('line')} />
      <path d="M24 38h44v26a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14V38Z" style={fill('sage')} />
      <path d="M68 44h3a8 8 0 0 1 0 16h-4" fill="none" strokeWidth="5" style={stroke('sage')} />
      <ellipse cx="46" cy="38" rx="22" ry="4.5" style={fill('ink-muted')} />
      <rect x="34" y="28" width="9" height="9" rx="3" style={fill('surface')} />
      <rect x="45" y="25" width="9" height="9" rx="3" style={fill('surface')} />
      <rect x="51" y="31" width="9" height="9" rx="3" style={fill('surface')} />
    </Frame>
  );
}

/** A dirty chai: the chai mug with a dark espresso top, and a coffee bean on the saucer. */
export function DirtyChaiIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="46" cy="82" rx="30" ry="5" style={fill('line')} />
      <path d="M58 14 50 40" fill="none" strokeWidth="5" style={stroke('sky')} />
      <path d="M24 36h44v28a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14V36Z" style={fill('sage')} />
      <path d="M68 42h3a8 8 0 0 1 0 16h-4" fill="none" strokeWidth="5" style={stroke('sage')} />
      <ellipse cx="46" cy="36" rx="22" ry="4.5" style={fill('ink-muted')} />
      <path d="M38 35.5c3-2 9 1 14-1" fill="none" strokeWidth="2" style={stroke('surface')} />
      <ellipse cx="78" cy="80" rx="6" ry="4" transform="rotate(-20 78 80)" style={fill('ink')} />
      <path d="M74 81c3-1 5-2 8-3" fill="none" strokeWidth="1.5" style={stroke('ink-muted')} />
    </Frame>
  );
}

/** English Breakfast: a dark teapot with a tea tag hanging from the lid. */
export function EnglishBreakfastIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M22 44a26 26 0 0 0 52 0Z" style={fill('ink-muted')} />
      <path d="M74 50c8-2 12-10 12-16" fill="none" strokeWidth="5" style={stroke('ink-muted')} />
      <path d="M22 50a8 8 0 0 1 0-12" fill="none" strokeWidth="5" style={stroke('ink-muted')} />
      <rect x="30" y="34" width="36" height="8" rx="4" style={fill('ink-muted')} />
      <circle cx="48" cy="28" r="5" style={fill('ink-muted')} />
      <path d="M52 30c6 2 8 8 8 16" fill="none" strokeWidth="1.5" style={stroke('ink')} />
      <rect x="55" y="46" width="10" height="12" rx="1.5" style={fill('surface')} />
      <ellipse cx="48" cy="84" rx="28" ry="4" style={fill('line')} />
    </Frame>
  );
}

/** Peppermint tea: the sage teapot with a sprig of mint. */
export function PeppermintTeaIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M22 50a26 26 0 0 0 52 0Z" style={fill('sage')} />
      <path d="M74 56c8-2 12-10 12-16" fill="none" strokeWidth="5" style={stroke('sage')} />
      <path d="M22 56a8 8 0 0 1 0-12" fill="none" strokeWidth="5" style={stroke('sage')} />
      <rect x="30" y="40" width="36" height="8" rx="4" style={fill('sage')} />
      <circle cx="48" cy="34" r="5" style={fill('sage')} />
      <path d="M62 38 70 14" fill="none" strokeWidth="2.5" style={stroke('sage-ink')} />
      <path d="M68 20c-8-2-12 2-12 8 8 1 12-3 12-8Z" style={fill('sage-ink')} />
      <path d="M66 26c8-3 13 0 14 6-8 2-13-1-14-6Z" style={fill('sage-ink')} />
      <ellipse cx="48" cy="88" rx="28" ry="4" style={fill('line')} />
    </Frame>
  );
}

/** Green tea: a round side-handled pot with a small handleless cup. */
export function GreenTeaIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="50" cy="84" rx="36" ry="4" style={fill('line')} />
      <path d="M20 58c0-14 9-22 22-22s22 8 22 22-9 22-22 22-22-8-22-22Z" style={fill('sage')} />
      <path d="M22 52 8 42" fill="none" strokeWidth="6" style={stroke('sage')} />
      <path d="M62 52 80 40" fill="none" strokeWidth="7" style={stroke('sage-ink')} />
      <ellipse cx="42" cy="38" rx="13" ry="3.5" style={fill('surface')} />
      <circle cx="42" cy="33" r="3.5" style={fill('sage-ink')} />
      <path d="M66 66h20l-2 12a4 4 0 0 1-4 3.5h-8a4 4 0 0 1-4-3.5l-2-12Z" style={fill('surface')} />
      <ellipse cx="76" cy="66" rx="10" ry="2.5" style={fill('sage')} />
    </Frame>
  );
}

/** An iced latte: milk floating over coffee and ice, with a straw. */
export function IcedLatteIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M58 6 52 26" fill="none" strokeWidth="4" style={stroke('accent')} />
      <path d="M26 24h44l-5 58a6 6 0 0 1-6 5H37a6 6 0 0 1-6-5L26 24Z" style={fill('sky')} />
      <path d="M26 24h44l-1.2 14H27.2L26 24Z" style={fill('surface')} />
      <rect x="34" y="44" width="12" height="12" rx="3" style={fill('surface')} />
      <rect x="50" y="52" width="12" height="12" rx="3" style={fill('surface')} />
      <ellipse cx="48" cy="90" rx="24" ry="3" style={fill('line')} />
    </Frame>
  );
}

/** An iced coffee: coffee and milk under a scoop of ice cream and cream, with a straw. */
export function IcedCoffeeIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M62 4 55 30" fill="none" strokeWidth="4" style={stroke('accent')} />
      <path d="M27 34h42l-4.5 47a6 6 0 0 1-6 5.5H37.5a6 6 0 0 1-6-5.5L27 34Z" style={fill('sky')} />
      <path d="M29.6 60h36.8l-1.9 21a6 6 0 0 1-6 5.5H37.5a6 6 0 0 1-6-5.5L29.6 60Z" style={fill('ink')} />
      <path d="M28.4 46h39.2l-1.2 14H29.6l-1.2-14Z" style={fill('ink-muted')} />
      <path d="M24 35a24 9 0 0 1 48 0Z" style={fill('surface')} />
      <circle cx="44" cy="25" r="10" style={fill('surface')} />
      <ellipse cx="48" cy="90" rx="24" ry="3" style={fill('line')} />
    </Frame>
  );
}

/** An iced chocolate: dark chocolate milk under whipped cream with a drizzle, and a straw. */
export function IcedChocolateIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M60 4 54 28" fill="none" strokeWidth="4" style={stroke('sky')} />
      <path d="M27 34h42l-4.5 47a6 6 0 0 1-6 5.5H37.5a6 6 0 0 1-6-5.5L27 34Z" style={fill('ink-muted')} />
      <path d="M28 44c6 4 10-2 14 2s8 4 12 0 9-2 13 2" fill="none" strokeWidth="3" style={stroke('ink')} />
      <path d="M24 35c0-6 6-8 10-8 1-6 7-9 14-9s13 3 14 9c4 0 10 2 10 8Z" style={fill('surface')} />
      <path d="M36 30c4-3 8 1 12-2s8 1 12-1" fill="none" strokeWidth="2.5" style={stroke('ink')} />
      <ellipse cx="48" cy="90" rx="24" ry="3" style={fill('line')} />
    </Frame>
  );
}

/** An iced long black: dark coffee over ice in a tumbler. */
export function IcedLongBlackIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <path d="M24 30h48l-4 50a6 6 0 0 1-6 5.5H34a6 6 0 0 1-6-5.5L24 30Z" style={fill('ink-muted')} />
      <path d="M24 30h48l-.5 6h-47L24 30Z" style={fill('sky')} />
      <rect x="32" y="42" width="13" height="13" rx="3" style={fill('surface')} />
      <rect x="50" y="48" width="13" height="13" rx="3" style={fill('surface')} />
      <rect x="38" y="62" width="12" height="12" rx="3" style={fill('surface')} />
      <ellipse cx="48" cy="90" rx="26" ry="3" style={fill('line')} />
    </Frame>
  );
}

/** A cold brew: a bottle of slow-steeped coffee with a sky label. */
export function ColdBrewIllustration(props: IllustrationProps) {
  return (
    <Frame {...props}>
      <ellipse cx="48" cy="90" rx="22" ry="3" style={fill('line')} />
      <rect x="40" y="6" width="16" height="8" rx="2" style={fill('accent')} />
      <path d="M41 14h14v6c0 6 7 8 7 15v46a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V35c0-7 7-9 7-15v-6Z" style={fill('ink-muted')} />
      <rect x="34" y="48" width="28" height="20" style={fill('sky')} />
      <path d="M41 58h14" fill="none" strokeWidth="3" style={stroke('ink-muted')} />
    </Frame>
  );
}

type IllustrationComponent = (props: IllustrationProps) => JSX.Element;

const categoryIllustrations: Record<MenuCategory, IllustrationComponent> = {
  coffee: CoffeeIllustration,
  tea: TeaIllustration,
  cold: ColdIllustration,
};

/** Art for each seeded menu item, keyed by item id. Unknown items fall back to their category art. */
const itemIllustrations: Record<number, IllustrationComponent> = {
  1: FlatWhiteIllustration,
  2: LatteIllustration,
  3: CappuccinoIllustration,
  4: LongBlackIllustration,
  5: PiccoloIllustration,
  6: ChaiIllustration,
  7: EnglishBreakfastIllustration,
  8: HotChocolateIllustration,
  9: IcedLatteIllustration,
  10: IcedLongBlackIllustration,
  11: ColdBrewIllustration,
  12: LongBlackIllustration, // Short Black
  13: PiccoloIllustration, // Macchiato
  14: PiccoloIllustration, // Long Macchiato
  15: CappuccinoIllustration, // Mocha
  16: FlatWhiteIllustration, // Magic
  17: DirtyChaiIllustration,
  18: PeppermintTeaIllustration,
  19: GreenTeaIllustration,
  20: CappuccinoIllustration, // Babyccino
  21: IcedCoffeeIllustration,
  22: IcedChocolateIllustration,
};

export function illustrationFor(item: Pick<MenuItem, 'id' | 'category'>): IllustrationComponent {
  return itemIllustrations[item.id] ?? categoryIllustrations[item.category];
}
