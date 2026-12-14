'use client';

import { useEffect } from 'react';

/**
 * Moves the soft highlight on .liquid-glass surfaces to follow the pointer,
 * as if a light were sliding across polished glass. One listener for the
 * whole site; it only writes two CSS variables on the surface under the
 * pointer, once per frame.
 */
export default function GlassLight() {
  useEffect(() => {
    // Chromium can run an SVG filter behind glass: switch on the edge
    // refraction for small pieces (.glass-lens, see GlassDefs).
    if (navigator.userAgentData?.brands?.some((b) => b.brand === 'Chromium')) {
      document.documentElement.classList.add('refract');
    }
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    let last = null;
    let point = null;

    const paint = () => {
      frame = 0;
      if (!point) return;
      const el = point.target instanceof Element ? point.target.closest('.liquid-glass') : null;
      if (last && last !== el) {
        last.style.removeProperty('--gx');
        last.style.removeProperty('--gy');
      }
      last = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', `${point.x - r.left}px`);
      el.style.setProperty('--gy', `${point.y - r.top}px`);
    };

    const onMove = (e) => {
      point = { x: e.clientX, y: e.clientY, target: e.target };
      if (!frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
