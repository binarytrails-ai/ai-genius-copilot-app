import type { ApiErrorBody, MenuResponse } from '@zava-brew/shared';

export async function fetchMenu(signal?: AbortSignal): Promise<MenuResponse> {
  const response = await fetch('/api/menu', { signal });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as Partial<ApiErrorBody> | null;
    throw new Error(body?.error?.message ?? `Menu request failed (${response.status})`);
  }
  return (await response.json()) as MenuResponse;
}
