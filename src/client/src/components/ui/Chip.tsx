import type { ReactNode } from 'react';
import './Chip.css';

export type ChipTone = 'dietary' | 'neutral';

export interface ChipProps {
  tone?: ChipTone;
  /** Full name for assistive tech when the visible label is an abbreviation, e.g. "GF" → "Gluten free". */
  label?: string;
  children: ReactNode;
}

export function Chip({ tone = 'neutral', label, children }: ChipProps) {
  return (
    <span className={`zb-chip zb-chip--${tone}`} title={label}>
      {label ? (
        <>
          <span aria-hidden="true">{children}</span>
          <span className="visually-hidden">{label}</span>
        </>
      ) : (
        children
      )}
    </span>
  );
}
