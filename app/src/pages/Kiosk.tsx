import { useState, type CSSProperties } from 'react';
import type { CreateOrderResponse } from '@zava-brew/shared';
import { Wordmark } from '../components/brand/Wordmark';
import { Card } from '../components/ui/Card';
import { CartRail } from '../features/cart/CartRail';
import { MenuItems } from '../features/cart/MenuItems';
import { OrderConfirmation } from '../features/cart/OrderConfirmation';
import { useCart } from '../features/cart/useCart';
import { SpecialsSlot } from '../features/specials';
import { categoryIllustrations, type IllustratedCategory } from '../illustrations';
import './Kiosk.css';

const categories: { id: IllustratedCategory; name: string; blurb: string }[] = [
  { id: 'coffee', name: 'Coffee', blurb: 'Espresso, milk and everything between' },
  { id: 'tea', name: 'Tea', blurb: 'Loose leaf, chai and herbal' },
  { id: 'cold', name: 'Cold drinks', blurb: 'Iced, shaken and poured over' },
  { id: 'food', name: 'Food', blurb: 'Pastries and toasties, baked daily' },
];

export function Kiosk() {
  const cartState = useCart();
  const [order, setOrder] = useState<CreateOrderResponse | null>(null);

  if (order) {
    return (
      <OrderConfirmation
        order={order}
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
        <Wordmark />
        <p className="kiosk__tagline">Order here, pick up at the bar</p>
      </header>

      <div className="kiosk__layout">
        <main id="menu" className="kiosk__menu" tabIndex={-1} aria-labelledby="menu-heading">
          <h1 id="menu-heading">What can we make you?</h1>
          <p className="kiosk__lede">Pick a category to start your order.</p>

          <SpecialsSlot />

          <ul className="kiosk__categories" aria-label="Menu categories">
            {categories.map(({ id, name, blurb }, index) => {
              const Illustration = categoryIllustrations[id];
              return (
                <Card as="li" key={id} className="kiosk__category" style={{ '--i': index } as CSSProperties}>
                  <Illustration className="kiosk__category-art" />
                  <h2 className="kiosk__category-name">{name}</h2>
                  <p className="kiosk__category-blurb">{blurb}</p>
                </Card>
              );
            })}
          </ul>
          <MenuItems onAdd={cartState.add} />
        </main>

        <CartRail cartState={cartState} onPlaced={setOrder} />
      </div>
    </div>
  );
}
