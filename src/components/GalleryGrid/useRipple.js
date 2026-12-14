'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * A ripple for gallery photos, like looking at a cake through warm air:
 * moving the pointer over a photo bends it slightly, in proportion to how
 * fast the pointer moves, and it settles back to sharp when the pointer
 * rests. One SVG filter (turbulence + displacement, rendered by the grid
 * with the given id) serves the whole grid, applied only to the photo under
 * the pointer. Mouse and trackpad only, and off with reduced motion.
 *
 * Returns pointer handlers for each tile.
 */
export default function useRipple(id) {
  const state = useRef({ img: null, amount: 0, target: 0, frame: 0, last: null, enabled: false, tick: null });

  useEffect(() => {
    const s = state.current;
    s.enabled =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const filter = () => document.getElementById(id);
    const tick = () => {
      const disp = filter()?.querySelector('feDisplacementMap');
      s.amount += (s.target - s.amount) * 0.18;
      s.target *= 0.9; // the air settles when the pointer stops
      if (s.amount < 0.05 && s.target < 0.05) {
        s.amount = 0;
        disp?.setAttribute('scale', '0');
        if (s.img && !s.img.closest('button')?.matches(':hover')) {
          s.img.style.filter = '';
          s.img = null;
        }
        s.frame = 0;
        return;
      }
      disp?.setAttribute('scale', s.amount.toFixed(2));
      s.frame = requestAnimationFrame(tick);
    };
    s.tick = tick;
    s.turbulence = () => filter()?.querySelector('feTurbulence');
    return () => cancelAnimationFrame(s.frame);
  }, [id]);

  const onPointerMove = useCallback(
    (e) => {
      const s = state.current;
      if (!s.enabled || !s.tick || e.pointerType !== 'mouse') return;
      const img = e.currentTarget.querySelector('img');
      if (s.img !== img) {
        if (s.img) s.img.style.filter = '';
        s.img = img;
        img.style.filter = `url(#${id})`;
        s.last = null;
      }
      const now = e.timeStamp;
      if (s.last) {
        const dt = Math.max(8, now - s.last.t);
        const speed = Math.hypot(e.clientX - s.last.x, e.clientY - s.last.y) / dt; // px per ms
        s.target = Math.min(28, s.target + speed * 9);
      }
      s.last = { x: e.clientX, y: e.clientY, t: now };
      // The pattern of the ripple drifts with the pointer
      const r = e.currentTarget.getBoundingClientRect();
      const fx = 0.008 + ((e.clientX - r.left) / r.width) * 0.006;
      const fy = 0.014 + ((e.clientY - r.top) / r.height) * 0.006;
      s.turbulence()?.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`);
      if (!s.frame) s.frame = requestAnimationFrame(s.tick);
    },
    [id],
  );

  const onPointerLeave = useCallback(() => {
    const s = state.current;
    s.target = 0;
    if (!s.frame && s.img) {
      s.img.style.filter = '';
      s.img = null;
    }
  }, []);

  return { onPointerMove, onPointerLeave };
}
