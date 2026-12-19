import type { ApiErrorBody, CreateOrderResponse, NewOrder } from '@zava-brew/shared';

/** Posts the order. Only item IDs and quantities are sent; the server prices it. */
export async function placeOrder(order: NewOrder): Promise<CreateOrderResponse> {
  const message = 'That didn’t go through. Give it another go, or order at the counter.';
  const unavailable = 'Sorry, something in your order has just run out. Take it out and try again.';
  let response: Response;
  try {
    response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
  } catch {
    throw new Error(message);
  }
  if (!response.ok) {
    // API messages are written for developers, so show the customer our own wording instead.
    const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
    throw new Error(body?.error?.code === 'ITEM_NOT_FOUND' ? unavailable : message);
  }
  return (await response.json()) as CreateOrderResponse;
}
