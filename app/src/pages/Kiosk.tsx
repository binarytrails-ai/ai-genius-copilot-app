import type { CSSProperties } from 'react';
import { Wordmark } from '../components/brand/Wordmark';
import { CartIcon } from '../components/icons';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Price } from '../components/ui/Price';
import { LoyaltySlot } from '../features/loyalty';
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
        </main>

        <aside className="kiosk__cart" aria-labelledby="cart-heading">
          <div className="kiosk__cart-inner">
            <h2 id="cart-heading">Your order</h2>
            <div className="kiosk__cart-empty">
              <CartIcon className="kiosk__cart-icon" />
              <p>Nothing here yet. Add a drink to get started.</p>
            </div>
            <LoyaltySlot />
            <dl className="kiosk__total">
              <dt>Total</dt>
              <dd>
                <Price cents={0} />
              </dd>
            </dl>
            <Button variant="primary" size="lg" block disabled>
              Place order
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
