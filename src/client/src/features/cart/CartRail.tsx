import { useEffect, useRef, useState } from 'react';
import { cartCount, cartTotalCents, type CreateOrderResponse } from '@zava-brew/shared';
import { CupMark } from '../../components/brand/CupMark';
import { CartIcon, CloseIcon } from '../../components/icons';
import { Button } from '../../components/ui/Button';
import { Price } from '../../components/ui/Price';
import { QuantityStepper } from '../../components/ui/QuantityStepper';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { LoyaltySlot } from '../loyalty';
import { placeOrder } from './placeOrder';
import { itemsLabel, type CartState } from './useCart';
import './CartRail.css';

/** Below this width the cart becomes a summary bar that opens a bottom sheet. Matches Kiosk.css. */
const COMPACT_CART_QUERY = '(max-width: 899.98px)';

export interface CartRailProps {
  cartState: CartState;
  onPlaced: (order: CreateOrderResponse) => void;
}

/** A small count that pops once when it changes (the key remounts it, replaying @starting-style). */
function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span key={count} className="cart-count" aria-hidden="true">
      {count}
    </span>
  );
}

function Announcer({ text }: { text: string }) {
  return (
    <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
      {text}
    </div>
  );
}

export function CartRail({ cartState, onPlaced }: CartRailProps) {
  const compact = useMediaQuery(COMPACT_CART_QUERY);
  const sheet = useRef<HTMLDialogElement>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { cart, announcement } = cartState;
  const count = cartCount(cart);

  useEffect(() => {
    const dialog = sheet.current;
    if (!compact || !dialog) return;
    const onClose = () => setSheetOpen(false);
    dialog.addEventListener('close', onClose);

    // Light dismiss where <dialog closedby="any"> is unsupported (Safari).
    let onClick: ((event: MouseEvent) => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      onClick = (event) => {
        if (event.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        const inside =
          r.top <= event.clientY && event.clientY <= r.bottom && r.left <= event.clientX && event.clientX <= r.right;
        if (!inside) dialog.close();
      };
      dialog.addEventListener('click', onClick);
    }
    return () => {
      dialog.removeEventListener('close', onClose);
      if (onClick) dialog.removeEventListener('click', onClick);
    };
  }, [compact]);

  const openSheet = () => {
    sheet.current?.showModal();
    setSheetOpen(true);
  };

  return (
    <aside className="kiosk__cart" aria-label="Your order">
      {/* The page is inert while the sheet is open, so announce from whichever part is live. */}
      {!(compact && sheetOpen) && <Announcer text={announcement} />}
      {compact ? (
        <>
          <div className="cart-bar">
            <p className="cart-bar__summary">
              <span className="cart-bar__icon">
                <CartIcon />
                <CountBadge count={count} />
              </span>
              <span className="cart-bar__text">
                <span className="cart-bar__label">{count === 0 ? 'Nothing in your order yet' : itemsLabel(count)}</span>
                {count > 0 && <Price cents={cartTotalCents(cart)} className="cart-bar__total" />}
              </span>
            </p>
            <Button variant="primary" size="lg" aria-haspopup="dialog" onClick={openSheet}>
              View order
            </Button>
          </div>
    
          <dialog ref={sheet} className="cart-sheet" aria-labelledby="cart-sheet-heading" closedby="any">
            {sheetOpen && <Announcer text={announcement} />}
            <span className="cart-sheet__handle" aria-hidden="true" />
            <CartPanel
              cartState={cartState}
              onPlaced={onPlaced}
              headingLevel={1}
              headingId="cart-sheet-heading"
              onClose={() => sheet.current?.close()}
            />
          </dialog>
        </>
      ) : (
        <div className="kiosk__cart-inner">
          <CartPanel cartState={cartState} onPlaced={onPlaced} headingLevel={2} />
        </div>
      )}
    </aside>
  );
}

interface CartPanelProps extends CartRailProps {
  headingLevel: 1 | 2;
  headingId?: string;
  onClose?: () => void;
}

function CartPanel({ cartState, onPlaced, headingLevel, headingId, onClose }: CartPanelProps) {
  const { cart, changeQty } = cartState;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const empty = cart.length === 0;
  const count = cartCount(cart);
  const Heading = headingLevel === 1 ? 'h1' : 'h2';

  async function submit() {
    setPending(true);
    setError(null);
    try {
      const order = await placeOrder({ lines: cart.map(({ itemId, quantity }) => ({ itemId, quantity })) });
      onPlaced(order);
    } catch (err) {
      // placeOrder always throws an Error with customer-facing wording.
      setError((err as Error).message);
      setPending(false);
    }
  }

  return (
    <>
      <div className="cart-panel__header">
        <Heading className="cart-panel__heading">
          {/* The sheet is named by this span alone, so its name stays "Your order" as the count changes. */}
          <span id={headingId}>Your order</span>{' '}
          {count > 0 && (
            <span className="cart-panel__count">
              <span aria-hidden="true">· </span>
              {itemsLabel(count)}
            </span>
          )}
        </Heading>
        {onClose && (
          <Button variant="ghost" className="cart-panel__close" aria-label="Back to menu" onClick={onClose}>
            <CloseIcon />
          </Button>
        )}
      </div>

      {empty ? (
        <div className="kiosk__cart-empty">
          <CupMark className="kiosk__cart-art" />
          <p className="kiosk__cart-empty-title">Your cup is empty</p>
          <p className="kiosk__cart-empty-text">Add something delicious to get started.</p>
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
        <dd className="zb-display">
          <span key={cartTotalCents(cart)} className="kiosk__total-amount">
            <Price cents={cartTotalCents(cart)} />
          </span>
        </dd>
      </dl>

      {error && (
        <p className="cart-error" role="alert">
          {error}
        </p>
      )}

      <Button variant="primary" size="lg" block disabled={empty || pending} onClick={submit}>
        {pending ? 'Sending to the barista…' : 'Place order'}
      </Button>
    </>
  );
}
