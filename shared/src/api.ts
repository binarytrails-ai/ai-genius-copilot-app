/** Response body of `GET /api/health`. */
export interface HealthResponse {
  ok: true;
}

/** The error every API route returns on failure, e.g. `{ code: 'ITEM_NOT_FOUND', message: '…' }`. */
export interface ApiError {
  code: string;
  message: string;
}

export interface ApiErrorBody {
  error: ApiError;
}
