import type { SVGProps } from 'react';

/** Decorative cup mark. Pair it with the Wordmark, which carries the accessible name. */
export function CupMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M17 6c-2 2.5 2 4.5 0 7M24 5c-2 2.5 2 4.5 0 7M31 6c-2 2.5 2 4.5 0 7"
        className="zb-steam"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ stroke: 'var(--zb-mocha)' }}
      />
      <path d="M8 18h30v10a14 14 0 0 1-14 14h-2A14 14 0 0 1 8 28V18Z" style={{ fill: 'var(--zb-terracotta)' }} />
      <path
        d="M38 21h2.5a5 5 0 0 1 0 10H37"
        fill="none"
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{ stroke: 'var(--zb-terracotta)' }}
      />
      <path d="M14 24h18" fill="none" strokeWidth="2.5" strokeLinecap="round" style={{ stroke: 'var(--zb-cream-raised)' }} />
    </svg>
  );
}
