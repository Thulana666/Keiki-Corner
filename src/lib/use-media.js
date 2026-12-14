'use client';

import { useSyncExternalStore } from 'react';

/**
 * True while a media query matches. Always false on the server and during
 * hydration, so pointer-only effects switch on after the first paint.
 */
export function useMedia(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** A mouse or trackpad: hover effects and magnetic pulls make sense. */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
