import { Wordmark } from '../components/brand/Wordmark';
import { CartIcon } from '../components/icons';
import { Button } from '../components/ui/Button';
import { MenuGrid } from '../components/menu/MenuGrid';
import { Price } from '../components/ui/Price';
import './Kiosk.css';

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
          <p className="kiosk__lede">Pick a category and tap Add to start your order.</p>
          <MenuGrid onAdd={() => {}} />
        </main>

        <aside className="kiosk__cart" aria-labelledby="cart-heading">
          <div className="kiosk__cart-inner">
            <h2 id="cart-heading">Your order</h2>
            <div className="kiosk__cart-empty">
              <CartIcon className="kiosk__cart-icon" />
              <p>Nothing here yet. Add a drink to get started.</p>
            </div>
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
