import { snowSprites } from './engines';

const rand = (a, b) => a + Math.random() * (b - a);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

const SWEEP = 0.75; // seconds for the break to cross the whole picture
const WHITEN = 0.5; // seconds for a speck of picture to turn into snow
const KEEP = 0.42; // share of specks that stay as falling flakes

/**
 * Breaks an on-screen picture into snow: it crumbles into specks from
 * `origin` (where it was closed) outwards, each speck turns white and soft,
 * and about half of them drift down as snowflakes and melt away. Runs on its
 * own layer over the page, which never takes clicks, and removes itself when
 * done. `classes.veil` fades out the dimmed page behind the pop-up.
 */
export function breakIntoSnow(img, origin, { veil: veilClass, canvas: canvasClass, radius = 0 }) {
  const rect = img.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const dpr = Math.min(2, window.devicePixelRatio || 1);

  // The dimmed page behind the pop-up, fading away (a CSS animation)
  const veil = document.createElement('div');
  veil.className = veilClass;
  veil.setAttribute('aria-hidden', 'true');

  const canvas = document.createElement('canvas');
  canvas.className = canvasClass;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // What is left of the picture; specks are cut out of it as they go
  const rest = document.createElement('canvas');
  rest.width = Math.round(rect.width * dpr);
  rest.height = Math.round(rect.height * dpr);
  const restCtx = rest.getContext('2d');
  restCtx.scale(dpr, dpr);
  restCtx.beginPath();
  restCtx.roundRect(0, 0, rect.width, rect.height, radius);
  restCtx.clip();
  restCtx.drawImage(img, 0, 0, rect.width, rect.height);

  // One colour per speck: the picture drawn tiny, one pixel per speck
  const cell = rect.width < 420 ? 6 : 7;
  const cols = Math.ceil(rect.width / cell);
  const rows = Math.ceil(rect.height / cell);
  const tiny = document.createElement('canvas');
  tiny.width = cols;
  tiny.height = rows;
  const tinyCtx = tiny.getContext('2d', { willReadFrequently: true });
  tinyCtx.drawImage(img, 0, 0, cols, rows);
  const colours = tinyCtx.getImageData(0, 0, cols, rows).data;

  const ox = origin.x - rect.left;
  const oy = origin.y - rect.top;
  const far = Math.max(
    Math.hypot(ox, oy),
    Math.hypot(rect.width - ox, oy),
    Math.hypot(ox, rect.height - oy),
    Math.hypot(rect.width - ox, rect.height - oy),
  );
  const outsideCorner = (x, y) => {
    const cx = Math.min(Math.max(x, radius), rect.width - radius);
    const cy = Math.min(Math.max(y, radius), rect.height - radius);
    return Math.hypot(x - cx, y - cy) > radius;
  };

  const specks = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lx = c * cell + cell / 2;
      const ly = r * cell + cell / 2;
      if (outsideCorner(lx, ly)) continue;
      const i = (r * cols + c) * 4;
      const dx = lx - ox;
      const dy = ly - oy;
      const d = Math.hypot(dx, dy) || 1;
      const keep = Math.random() < KEEP;
      specks.push({
        cx: c * cell, // its square in the picture
        cy: r * cell,
        x: rect.left + lx, // its centre on screen
        y: rect.top + ly,
        colour: `rgb(${colours[i]}, ${colours[i + 1]}, ${colours[i + 2]})`,
        at: (d / far) * SWEEP + rand(0, 0.12),
        // A puff away from where it broke, then a slow fall
        vx: (dx / d) * rand(30, 130) + rand(-25, 25),
        vy: (dy / d) * rand(20, 90) - rand(20, 80),
        fall: rand(40, 105),
        swayA: rand(10, 28),
        swayF: rand(0.8, 1.8),
        phase: rand(0, Math.PI * 2),
        flake: keep ? rand(1.5, 3.4) : 0,
        crystal: keep && Math.random() < 0.1,
        rot: rand(0, Math.PI),
        life: rand(1.6, 2.9),
        free: false,
        gone: false,
      });
    }
  }

  const sprites = snowSprites();
  document.body.append(veil, canvas);

  let start = 0;
  let last = 0;
  let waiting = specks.length; // still part of the picture
  let alive = specks.length;

  const draw = (now) => {
    if (!start) {
      start = now;
      last = now;
    }
    const t = (now - start) / 1000;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const settle = Math.pow(0.22, dt);
    const ease = 1 - Math.pow(0.25, dt);

    ctx.clearRect(0, 0, W, H);

    for (const s of specks) {
      if (s.free || t < s.at) continue;
      s.free = true;
      waiting--;
      restCtx.clearRect(s.cx - 0.5, s.cy - 0.5, cell + 1, cell + 1);
    }
    if (waiting > 0) ctx.drawImage(rest, rect.left, rect.top, rect.width, rect.height);

    for (const s of specks) {
      if (!s.free || s.gone) continue;
      const age = t - s.at;
      s.vx *= settle;
      s.vy += (s.fall - s.vy) * ease;
      s.x += (s.vx + Math.sin(age * s.swayF + s.phase) * s.swayA * Math.min(1, age)) * dt;
      s.y += s.vy * dt;

      const white = clamp01(age / WHITEN);
      const melt = s.flake ? clamp01((s.life - age) / 0.7) : 1;
      if ((!s.flake && white >= 1) || melt <= 0 || s.y > H + 20) {
        s.gone = true;
        alive--;
        continue;
      }

      // The coloured speck, shrinking as it turns to snow
      if (white < 1) {
        const size = cell * (1 - white * 0.65);
        ctx.globalAlpha = 1 - white;
        ctx.fillStyle = s.colour;
        ctx.fillRect(s.x - size / 2, s.y - size / 2, size, size);
      }

      // The snowflake it becomes
      if (s.flake && white > 0) {
        ctx.globalAlpha = white * melt;
        if (s.crystal) {
          const size = ((s.flake * 2.6) / 24) * sprites.size;
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot + age * 0.6);
          ctx.drawImage(sprites.crystal, -size / 2, -size / 2, size, size);
          ctx.restore();
        } else {
          const size = (s.flake / 12) * sprites.size;
          ctx.drawImage(sprites.disc, s.x - size / 2, s.y - size / 2, size, size);
        }
      }
    }
    ctx.globalAlpha = 1;

    if ((waiting > 0 || alive > 0) && t < 6) {
      requestAnimationFrame(draw);
    } else {
      veil.remove();
      canvas.remove();
    }
  };

  // Paint the whole picture now, before the pop-up closes, so there is no gap
  ctx.drawImage(rest, rect.left, rect.top, rect.width, rect.height);
  requestAnimationFrame(draw);
}
