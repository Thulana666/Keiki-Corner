'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './SugarGlass.module.css';

// Drawing space for the pane: 100 wide, 125 tall (the frame is 4:5).
const W = 100;
const H = 125;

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
 * How a pane breaks from an impact point: cracks run out from it, rings of
 * cracks cross them, and the cells between become the shards. Some cells
 * split again along a diagonal, so no two shards are alike.
 */
function breakPane(ix, iy, seed) {
  const rand = random(seed);
  const rays = 11;
  const rings = [7, 17, 31, 52, 220];
  const turn = rand() * Math.PI;
  const angles = Array.from({ length: rays }, (_, i) => turn + (i / rays) * Math.PI * 2 + (rand() - 0.5) * 0.35);
  const points = rings.map((radius) =>
    angles.map((a) => {
      const r = radius * (0.78 + rand() * 0.44);
      return [ix + Math.cos(a) * r, iy + Math.sin(a) * r];
    }),
  );

  const polys = [];
  for (let a = 0; a < rays; a += 1) {
    const b = (a + 1) % rays;
    polys.push([[ix, iy], points[0][a], points[0][b]]);
    for (let r = 0; r < rings.length - 1; r += 1) {
      const quad = [points[r][a], points[r + 1][a], points[r + 1][b], points[r][b]];
      if (rand() < 0.45) {
        polys.push([quad[0], quad[1], quad[2]], [quad[0], quad[2], quad[3]]);
      } else {
        polys.push(quad);
      }
    }
  }

  const maxDist = Math.hypot(W, H);
  const shards = polys.map((poly) => {
    const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length;
    const cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
    const dx = cx - ix;
    const dy = cy - iy;
    const dist = Math.hypot(dx, dy) || 1;
    return {
      clip: `polygon(${poly.map(([x, y]) => `${x.toFixed(2)}% ${((y / H) * 100).toFixed(2)}%`).join(', ')})`,
      origin: `${cx.toFixed(1)}% ${((cy / H) * 100).toFixed(1)}%`,
      nx: dx / dist,
      ny: dy / dist,
      push: 0.12 + rand() * 0.3, // outward, as a share of the frame width
      fall: 0.55 + rand() * 0.6, // downward, as a share of the frame height
      spin: (rand() - 0.5) * 90,
      tiltX: (rand() - 0.5) * 140,
      tiltY: (rand() - 0.5) * 140,
      delay: (dist / maxDist) * 0.35 + rand() * 0.08,
      light: Math.round(rand() * 360),
    };
  });

  // Crack lines for the moment of impact: the rays and the inner rings.
  const cracks = [
    ...angles.map((_, a) => `M${ix},${iy} ${points.slice(0, 4).map((ring) => ring[a].join(',')).join(' ')}`),
    ...points.slice(0, 3).map((ring) => `M${ring.map((p) => p.join(',')).join(' L')} Z`),
  ];

  return { shards, cracks };
}

/**
 * A pane of sugar glass, the clear sheet bakers make from boiled sugar,
 * over a photo. It cracks and falls away once when it comes into view, and
 * a tap sets a fresh pane that breaks where the next tap lands. Purely
 * decorative (the parent is aria-hidden); with reduced motion the photo is
 * shown without the pane.
 */
export default function SugarGlass({ children, className = '' }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [state, setState] = useState('whole'); // whole → cracked → falling → clear
  const [impact, setImpact] = useState({ x: 58, y: 52, seed: 7 });
  const [size, setSize] = useState({ w: 360, h: 450 });
  const { shards, cracks } = useMemo(() => breakPane(impact.x, impact.y, impact.seed), [impact]);

  // Break once, shortly after the page shows it.
  useEffect(() => {
    if (reduce) return undefined;
    const el = ref.current;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      timer = setTimeout(() => setState((s) => (s === 'whole' ? 'cracked' : s)), 900);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [reduce]);

  useEffect(() => {
    if (state === 'cracked') {
      const el = ref.current;
      setSize({ w: el.offsetWidth, h: el.offsetHeight });
      const id = setTimeout(() => setState('falling'), 420);
      return () => clearTimeout(id);
    }
    if (state === 'falling') {
      const id = setTimeout(() => setState('clear'), 1900);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [state]);

  const onClick = (e) => {
    if (reduce) return;
    if (state === 'clear') {
      setState('whole');
      return;
    }
    if (state !== 'whole') return;
    const r = ref.current.getBoundingClientRect();
    setImpact({
      x: ((e.clientX - r.left) / r.width) * W,
      y: ((e.clientY - r.top) / r.height) * H,
      seed: Math.floor(Math.random() * 1e9),
    });
    setState('cracked');
  };

  const showPane = !reduce && (state === 'whole' || state === 'cracked');

  return (
    <div ref={ref} className={`${styles.frame} ${className}`} onClick={onClick} data-state={reduce ? 'clear' : state}>
      {children}

      {showPane && (
        <div className={`${styles.glass} ${styles.pane}`}>
          <span className={styles.etch}>404</span>
        </div>
      )}

      {state === 'cracked' && !reduce && (
        <svg className={styles.cracks} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          {cracks.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.32, delay: i < 11 ? 0 : 0.08, ease: 'easeOut' }}
            />
          ))}
        </svg>
      )}

      {state === 'falling' && !reduce && (
        <div className={styles.shards}>
          {shards.map((s) => (
            <motion.div
              key={s.clip}
              className={`${styles.glass} ${styles.shard}`}
              style={{ clipPath: s.clip, transformOrigin: s.origin, '--light': `${s.light}deg`, transformPerspective: 700 }}
              initial={{ x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, opacity: 1 }}
              animate={{
                x: s.nx * s.push * size.w,
                y: s.ny * s.push * size.w * 0.5 + s.fall * size.h,
                rotate: s.spin,
                rotateX: s.tiltX,
                rotateY: s.tiltY,
                opacity: 0,
              }}
              transition={{
                delay: s.delay,
                x: { duration: 1.3, ease: [0.2, 0.7, 0.4, 1] },
                y: { duration: 1.3, ease: [0.55, 0, 0.9, 0.6] },
                default: { duration: 1.3, ease: 'easeIn' },
                opacity: { duration: 1.2, ease: [0.6, 0, 1, 1] },
              }}
            >
              <span className={styles.etch}>404</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
