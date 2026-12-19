import { useState } from 'react';
import type { CreateOrderResponse } from '@zava-brew/shared';
import { Wordmark } from '../components/brand/Wordmark';
import { CartRail } from '../features/cart/CartRail';
import { OrderConfirmation } from '../features/cart/OrderConfirmation';
import { useCart } from '../features/cart/useCart';
import { MenuGrid } from '../features/menu/MenuGrid';
import { SpecialsSlot } from '../features/specials';
import './Kiosk.css';

export function Kiosk() {
  const cartState = useCart();
  const [order, setOrder] = useState<CreateOrderResponse | null>(null);

  if (order) {
    return (
      <OrderConfirmation
        order={order}
        lines={cartState.cart}
        onReset={() => {
          cartState.clear();
          setOrder(null);
        }}
      />
    );
  }

  return (
    <div className="kiosk">
      <a className="skip-link" href="#menu">
        Skip to menu
      </a>
      <header className="kiosk__header">
        <Wordmark size="lg" />
        <p className="kiosk__tagline">Order here, grab it at the bar</p>
      </header>

      <div className="kiosk__layout">
        <main id="menu" className="kiosk__menu" tabIndex={-1} aria-labelledby="menu-heading">
          <h1 id="menu-heading">What are you after today?</h1>
          <p className="kiosk__lede">Pick a drink, tap Add, and we’ll do the rest.</p>

          <SpecialsSlot />

          <MenuGrid onAdd={cartState.add} />
        </main>

        <CartRail cartState={cartState} onPlaced={setOrder} />
      </div>
    </div>
  );
}
