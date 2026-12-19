import { formatCents } from '@zava-brew/shared';
import './Price.css';

export interface PriceProps {
  cents: number;
  className?: string;
}

export function Price({ cents, className }: PriceProps) {
  return <span className={className ? `zb-price ${className}` : 'zb-price'}>{formatCents(cents)}</span>;
}
