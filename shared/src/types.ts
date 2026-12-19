export type MenuCategory = 'coffee' | 'tea' | 'cold' | 'food';

export const MENU_CATEGORIES: readonly MenuCategory[] = ['coffee', 'tea', 'cold', 'food'];

export interface MenuItem {
  id: number;
  name: string;
  category: MenuCategory;
  description: string;
  /** Integer cents in AUD. */
  priceCents: number;
  available: boolean;
}

/** A line as stored on an order, with the price captured when the order was placed. */
export interface OrderLine {
  orderId: number;
  itemId: number;
  qty: number;
  unitPriceCents: number;
}

export type OrderStatus = 'new';

export interface Order {
  id: number;
  number: number;
  status: OrderStatus;
  totalCents: number;
  /** ISO 8601, UTC. */
  createdAt: string;
}

/** What the client sends: item IDs and quantities only. Prices are always computed on the server. */
export interface NewOrder {
  lines: { itemId: number; quantity: number }[];
}
