import { useState } from 'react';
import { cartTotalCents, type CreateOrderResponse } from '@zava-brew/shared';
import { CartIcon } from '../../components/icons';
import { Button } from '../../components/ui/Button';
import { Price } from '../../components/ui/Price';
import { QuantityStepper } from '../../components/ui/QuantityStepper';
import { LoyaltySlot } from '../loyalty';
import { placeOrder } from './placeOrder';
import type { CartState } from './useCart';
import './CartRail.css';

export interface CartRailProps {
  cartState: CartState;
  onPlaced: (order: CreateOrderResponse) => void;
}

export function CartRail({ cartState, onPlaced }: CartRailProps) {
  const { cart, announcement, changeQty } = cartState;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const empty = cart.length === 0;

  async function submit() {
    setPending(true);
    setError(null);
    try {
      const order = await placeOrder({ lines: cart.map(({ itemId, quantity }) => ({ itemId, quantity })) });
      onPlaced(order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't place your order. Please try again.");
      setPending(false);
    }
  }

  return (
    <aside className="kiosk__cart" aria-labelledby="cart-heading">
      <div className="kiosk__cart-inner">
        <h2 id="cart-heading">Your order</h2>
        <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {empty ? (
          <div className="kiosk__cart-empty">
            <CartIcon className="kiosk__cart-icon" />
            <p>Nothing here yet. Add a drink to get started.</p>
          </div>
        ) : (
          <ul className="cart-lines" aria-label="Items in your order">
            {cart.map((line) => (
              <li key={line.itemId} className="cart-line">
                <div className="cart-line__info">
                  <span className="cart-line__name">{line.name}</span>
                  <Price cents={line.unitPriceCents * line.quantity} className="cart-line__price" />
                </div>
                <QuantityStepper itemName={line.name} value={line.quantity} onChange={(q) => changeQty(line.itemId, q)} />
              </li>
            ))}
          </ul>
        )}

        <LoyaltySlot />

        <dl className="kiosk__total">
          <dt>Total</dt>
          <dd>
            <Price cents={cartTotalCents(cart)} />
          </dd>
        </dl>

        {error && (
          <p className="cart-error" role="alert">
            {error}
          </p>
        )}

        <Button variant="primary" size="lg" block disabled={empty || pending} onClick={submit}>
          {pending ? 'Placing order…' : 'Place order'}
        </Button>
      </div>
    </aside>
  );
}
