import { useEffect, useRef } from 'react';
import type { CreateOrderResponse } from '@zava-brew/shared';
import { CupMark } from '../../components/brand/CupMark';
import { Button } from '../../components/ui/Button';
import { Price } from '../../components/ui/Price';
import './OrderConfirmation.css';

export interface OrderConfirmationProps {
  order: CreateOrderResponse;
  onReset: () => void;
}

export function OrderConfirmation({ order, onReset }: OrderConfirmationProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <main className="confirmation">
      <CupMark className="confirmation__cup" />
      <h1 ref={heading} tabIndex={-1} className="confirmation__heading">
        Order <span className="confirmation__number">#{order.number}</span> — we&rsquo;re on it
      </h1>
      <p className="confirmation__total">
        Your total is <Price cents={order.totalCents} />. Pick it up at the bar when we call your number.
      </p>
      <Button variant="primary" size="lg" onClick={onReset}>
        Start new order
      </Button>
    </main>
  );
}
