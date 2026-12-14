'use client';

import { useEffect, useRef } from 'react';
import { ENGINES } from './engines';
import styles from './Seasonal.module.css';

const INTERACTIVE =
  'a, button, input, textarea, select, label, summary, [role="button"], [role="dialog"], [tabindex]:not([tabindex="-1"])';

/**
 * A transparent canvas over the whole window that runs one of the seasonal
 * engines (engines.js). It never takes clicks or scrolling from the page,
 * sleeps while the tab is hidden, and stops drawing when there is nothing
 * left to draw.
 *
 * - playing: false clears it (the visitor stopped the snow or petals)
 * - replay: a number; changing it starts another fireworks show
 * - firstShow: fireworks only, start a show as soon as it mounts
 */
export default function SeasonCanvas({ effect, playing = true, replay = 0, firstShow = false }) {
  const canvasRef = useRef(null);
  const api = useRef(null);

  useEffect(() => {
    if (!playing) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const engine = ENGINES[effect]();
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;

    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      engine.resize(w, h);
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      engine.step(dt);
      engine.draw(ctx, dt);
      if (engine.alive()) {
        frame = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        frame = 0;
      }
    };

    const start = () => {
      if (frame || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    fit();
    if (effect === 'fireworks' && firstShow) engine.show();
    start();

    api.current = {
      show: () => {
        engine.show?.();
        start();
      },
    };

    // The mouse blows nearby snow and petals aside (touch moves scroll instead)
    let pointer = null;
    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse' || !engine.push) return;
      if (pointer) {
        const dt = Math.max(0.008, (e.timeStamp - pointer.t) / 1000);
        engine.push(e.clientX, e.clientY, (e.clientX - pointer.x) / dt, (e.clientY - pointer.y) / dt);
      }
      pointer = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    };

    let scrollY = window.scrollY;
    const onScroll = () => {
      engine.scroll?.(window.scrollY - scrollY);
      scrollY = window.scrollY;
    };

    // On New Year's Day, a tap on an empty part of the page sets one off
    const onClick = (e) => {
      if (!engine.burstAt || e.target.closest?.(INTERACTIVE)) return;
      if (window.getSelection?.().toString()) return;
      engine.burstAt(e.clientX, e.clientY);
      start();
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    window.addEventListener('resize', fit);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      api.current = null;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      window.removeEventListener('resize', fit);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [effect, playing, firstShow]);

  useEffect(() => {
    if (replay) api.current?.show();
  }, [replay]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
