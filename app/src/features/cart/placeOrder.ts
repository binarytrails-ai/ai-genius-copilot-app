import type { ApiErrorBody, CreateOrderResponse, NewOrder } from '@zava-brew/shared';

/** Posts the order. Only item IDs and quantities are sent; the server prices it. */
export async function placeOrder(order: NewOrder): Promise<CreateOrderResponse> {
  const message = "We couldn't place your order. Please try again.";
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
    const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
    throw new Error(body?.error?.message ?? message);
  }
  return (await response.json()) as CreateOrderResponse;
}
