'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import Photo from '@/components/Photo/Photo';
import styles from './Hero.module.css';

const HOLD_MS = 6500; // how long each photo stays before it blows away
const CELL = 3; // size of one sugar-dust particle, in CSS pixels
// How far past the arch the dust may drift: mostly up and to the right.
const PAD = { top: 120, right: 110, bottom: 24, left: 24 };

/** Small seeded random numbers, so every run looks a little different. */
function random(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The hero arch shows a few baking photos in turn. When it is time to move
 * on, the photo on show breaks into fine dust, like icing sugar caught by a
 * breath of air, sweeping from the bottom left to the top right, while the
 * next photo comes into focus underneath.
 *
 * The dust is drawn on one canvas, at device resolution, from the photo's
 * own pixels: parts not yet blown away keep the photo's full detail, and
 * each particle carries the colour of the spot it left. It only runs while
 * the hero is on screen and the tab is visible, and it can be paused.
 * Reduced motion: the first photo stays, with no dust and no timer.
 */
export default function DissolvePhotos({ photos, sizes }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the timer ring
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const busy = useRef(false);
  const visible = useRef(true);
  const frame = useRef(0);

  const advance = useCallback(() => {
    const next = (index + 1) % photos.length;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const img = stage?.querySelector(`[data-slot="${index}"] img`);
    const finish = () => {
      busy.current = false;
      setCycle((c) => c + 1);
    };

    if (!stage || !canvas || !img?.complete || !img.naturalWidth) {
      setIndex(next);
      finish();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const cw = Math.round((w + PAD.left + PAD.right) * dpr);
    const ch = Math.round((h + PAD.top + PAD.bottom) * dpr);
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    // 1. The photo as it looks now (object-fit: cover at its crop).
    const [px, py] = (photos[index].position || '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const ox = PAD.left * dpr;
    const oy = PAD.top * dpr;
    ctx.save();
    ctx.beginPath();
    // The arch: a half circle on top of a rectangle
    const r = (w / 2) * dpr;
    ctx.moveTo(ox, oy + r);
    ctx.arc(ox + r, oy + r, r, Math.PI, 0);
    ctx.lineTo(ox + w * dpr, oy + h * dpr);
    ctx.lineTo(ox, oy + h * dpr);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(img, ox + (w - dw) * px * dpr, oy + (h - dh) * py * dpr, dw * dpr, dh * dpr);
    ctx.restore();

    let base;
    try {
      base = ctx.getImageData(0, 0, cw, ch);
    } catch {
      setIndex(next);
      finish();
      return;
    }

    // 2. One particle per cell of the arch, with its colour and timing.
    const rand = random(Date.now());
    const src = new Uint32Array(base.data.buffer);
    const remaining = new Uint32Array(src); // the photo minus cells already blown away
    const out = ctx.createImageData(cw, ch);
    const buf = new Uint32Array(out.data.buffer);
    const size = Math.max(1, Math.round(CELL * dpr));
    const parts = [];
    for (let y = 0; y < h; y += CELL) {
      for (let x = 0; x < w; x += CELL) {
        const sx = Math.round((PAD.left + x + CELL / 2) * dpr);
        const sy = Math.round((PAD.top + y + CELL / 2) * dpr);
        const color = src[sy * cw + sx];
        if (!(color >>> 24)) continue; // outside the arch
        const along = (x / w) * 0.62 + (1 - y / h) * 0.38; // bottom left first
        parts.push({
          x0: (PAD.left + x) * dpr,
          y0: (PAD.top + y) * dpr,
          color: color & 0x00ffffff,
          delay: along * 1.05 + rand() * 0.22,
          life: 0.9 + rand() * 0.9,
          vx: (30 + rand() * 90) * dpr,
          vy: -(25 + rand() * 70) * dpr,
          wob: rand() * Math.PI * 2,
          released: false,
        });
      }
    }
    let end = 0;
    for (let i = 0; i < parts.length; i += 1) end = Math.max(end, parts[i].delay + parts[i].life);

    // The canvas now shows the photo exactly as it was, so the photo beneath
    // can change without anyone seeing a jump.
    ctx.putImageData(base, 0, 0);
    setIndex(next);

    const clearCell = (p) => {
      for (let yy = 0; yy < size; yy += 1) {
        const row = (Math.round(p.y0) + yy) * cw + Math.round(p.x0);
        remaining.fill(0, row, row + size);
      }
    };

    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / 1000;
      buf.set(remaining);
      for (let i = 0; i < parts.length; i += 1) {
        const p = parts[i];
        const local = t - p.delay;
        if (local < 0 || local > p.life) {
          if (local > p.life && !p.released) {
            p.released = true;
            clearCell(p);
          }
          continue;
        }
        if (!p.released) {
          p.released = true;
          clearCell(p);
        }
        const k = local / p.life;
        // Drift with the air, lift a little faster as it goes, and sway.
        const x = Math.round(p.x0 + p.vx * local + Math.sin(p.wob + local * 4) * 6 * dpr * k);
        const y = Math.round(p.y0 + p.vy * local - 22 * dpr * local * local);
        if (x < 0 || y < 0 || x + size >= cw || y + size >= ch) continue;
        const alpha = Math.round(255 * (1 - k) * (1 - k));
        const px32 = (alpha << 24) | p.color;
        const s = k > 0.5 ? size - 1 || 1 : size; // grains shrink as they fade
        for (let yy = 0; yy < s; yy += 1) {
          const row = (y + yy) * cw + x;
          buf.fill(px32, row, row + s);
        }
      }
      ctx.putImageData(out, 0, 0);
      if (t < end) {
        frame.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        finish();
      }
    };
    frame.current = requestAnimationFrame(tick);
  }, [index, photos]);

  // Run only while the hero is on screen and the tab is in front.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting && document.visibilityState === 'visible';
    });
    io.observe(stage);
    const onVis = () => {
      if (document.visibilityState !== 'visible') visible.current = false;
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // The timer: one photo every HOLD_MS, skipped while hidden.
  useEffect(() => {
    if (reduce || paused || photos.length < 2) return undefined;
    const id = setTimeout(() => {
      if (busy.current) return;
      if (!visible.current) {
        setCycle((c) => c + 1); // try again later
        return;
      }
      busy.current = true;
      advance();
    }, HOLD_MS);
    return () => clearTimeout(id);
  }, [reduce, paused, cycle, advance, photos.length]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <>
      <div ref={stageRef} className={styles.arch}>
        {photos.map((p, i) => (
          <div
            key={p.id}
            data-slot={i}
            className={styles.slide}
            data-active={i === index}
            aria-hidden={i === index ? undefined : true}
          >
            <Photo id={p.id} sizes={sizes} position={p.position} priority={i === 0} />
          </div>
        ))}
      </div>
      <canvas
        ref={canvasRef}
        className={styles.dust}
        aria-hidden="true"
        style={{
          top: -PAD.top,
          left: -PAD.left,
          width: `calc(100% + ${PAD.left + PAD.right}px)`,
          height: `calc(100% + ${PAD.top + PAD.bottom}px)`,
        }}
      />
      {!reduce && photos.length > 1 && (
        <button
          type="button"
          className={`liquid-glass glass-lens ${styles.timer}`}
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? 'Play the photo slideshow' : 'Pause the photo slideshow'}
          aria-pressed={paused}
        >
          <svg viewBox="0 0 36 36" className={styles.ring} aria-hidden="true">
            <circle cx="18" cy="18" r="16" />
            <circle
              key={cycle}
              cx="18"
              cy="18"
              r="16"
              className={styles.ringFill}
              style={{ animationDuration: `${HOLD_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
            />
          </svg>
          {paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} fill="currentColor" />}
        </button>
      )}
    </>
  );
}
