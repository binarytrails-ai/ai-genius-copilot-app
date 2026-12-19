import { useCallback, useSyncExternalStore } from 'react';

/** Tracks a media query. Returns false where matchMedia is unavailable (e.g. jsdom). */
export function useMediaQuery(query: string): boolean {
  // Stable per query, so React doesn't re-subscribe on every render.
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (typeof window.matchMedia !== 'function') return () => {};
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => typeof window.matchMedia === 'function' && window.matchMedia(query).matches,
    () => false,
  );
}
