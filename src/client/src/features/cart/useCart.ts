import { useCallback, useState } from 'react';
import { addItem, cartCount, cartTotalCents, formatCents, setQty, type Cart, type MenuItem } from '@zava-brew/shared';

type Addable = Pick<MenuItem, 'id' | 'name' | 'priceCents'>;

export interface CartState {
  cart: Cart;
  /** Plain-text description of the latest change, for a polite live region. */
  announcement: string;
  add: (item: Addable) => void;
  changeQty: (itemId: number, quantity: number) => void;
  clear: () => void;
}

export const itemsLabel = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`;

const summary = (cart: Cart) => `${itemsLabel(cartCount(cart))} in your order, ${formatCents(cartTotalCents(cart))}.`;

export function useCart(): CartState {
  const [state, setState] = useState<{ cart: Cart; announcement: string }>({ cart: [], announcement: '' });

  const add = useCallback((item: Addable) => {
    setState(({ cart }) => {
      const next = addItem(cart, item);
      return { cart: next, announcement: `${item.name} added. ${summary(next)}` };
    });
  }, []);

  const changeQty = useCallback((itemId: number, quantity: number) => {
    setState(({ cart }) => {
      const name = cart.find((line) => line.itemId === itemId)?.name ?? 'Item';
      const next = setQty(cart, itemId, quantity);
      if (next.length === 0) {
        return { cart: next, announcement: `${name} removed. Your order is empty.` };
      }
      const lead = next.length < cart.length ? `${name} removed.` : `${name} updated to ${quantity}.`;
      return { cart: next, announcement: `${lead} ${summary(next)}` };
    });
  }, []);

  const clear = useCallback(() => setState({ cart: [], announcement: '' }), []);

  return { cart: state.cart, announcement: state.announcement, add, changeQty, clear };
}
