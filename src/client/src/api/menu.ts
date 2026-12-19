import type { ApiErrorBody, MenuResponse } from '@zava-brew/shared';

export async function fetchMenu(signal?: AbortSignal): Promise<MenuResponse> {
  const response = await fetch('/api/menu', { signal });
  if (!response.ok) {
    let message = `Menu request failed (${response.status})`;
    try {
      const body = (await response.json()) as Partial<ApiErrorBody>;
      if (body.error?.message) message = body.error.message;
    } catch {
      // keep the default message
    }
    throw new Error(message);
  }
  return (await response.json()) as MenuResponse;
}
