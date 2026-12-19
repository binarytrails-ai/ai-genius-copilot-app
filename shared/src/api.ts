import type { MenuCategory, MenuItem } from './types.ts';

/** Response body of `GET /api/health`. */
export interface HealthResponse {
  ok: true;
}

/** Response body of `GET /api/menu`: available items grouped by category. */
export type MenuResponse = Partial<Record<MenuCategory, MenuItem[]>>;

/** Response body of `POST /api/orders`. */
export interface CreateOrderResponse {
  id: number;
  number: number;
  totalCents: number;
}

/** The error every API route returns on failure, e.g. `{ code: 'ITEM_NOT_FOUND', message: '…' }`. */
export interface ApiError {
  code: string;
  message: string;
}

export interface ApiErrorBody {
  error: ApiError;
}

