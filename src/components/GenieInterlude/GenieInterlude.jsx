'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Photo from '@/components/Photo/Photo';
import styles from './GenieInterlude.module.css';

const ROWS = 30;
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/**
 * The outline of the photo at scroll progress p (0 to 1), as a clip-path.
 * Like a window minimised into a dock, the bottom narrows and drops first
 * and the top follows later, so the photo pours down through a funnel into
 * the next section, the way batter runs into a tin.
 */
function genie(p) {
  const q = clamp((p - 0.08) / 0.84);
  const left = [];
  const right = [];
  for (let i = 0; i <= ROWS; i += 1) {
    const t = i / ROWS; // 0 = top edge, 1 = bottom edge
    const drop = ease(clamp(q * 1.45 - (1 - t) * 0.45));
    const pinch = ease(clamp(q * 1.9 - (1 - t) * 0.9));
    const y = lerp(t * 100, 97, drop);
    const half = lerp(50, 1.5, pinch);
    left.push(`${(50 - half).toFixed(2)}% ${y.toFixed(2)}%`);
    right.push(`${(50 + half).toFixed(2)}% ${y.toFixed(2)}%`);
  }
  return `polygon(${[...left, ...right.reverse()].join(', ')})`;
}

/**
 * A full-screen baking photo between the brand story and the cake types.
 * As the page scrolls, the photo funnels down into a point and the cake
 * types appear below it. The section is simply taller than the screen and
 * its picture is sticky: scrolling is never taken over, so wheel, keys,
 * touch and scroll bars all work as normal. With reduced motion the
 * section is a plain photo with both lines (see the CSS).
 */
export default function GenieInterlude() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const clipPath = useTransform(p, genie);
  const photoY = useTransform(p, [0.1, 0.9], ['0%', '16%']);
  const photoScale = useTransform(p, [0, 0.9], [1.08, 0.86]);
  const fade = useTransform(p, [0.9, 0.97], [1, 0]);
  const firstOpacity = useTransform(p, [0.08, 0.3], [1, 0]);
  const firstY = useTransform(p, [0.08, 0.3], ['0rem', '-3rem']);
  // The second line waits until the photo's top edge has dropped below it.
  const secondOpacity = useTransform(p, [0.64, 0.76, 0.92, 1], [0, 1, 1, 0.4]);
  const secondY = useTransform(p, [0.64, 0.76], ['2rem', '0rem']);
  const dropScale = useTransform(p, [0.88, 0.97], [0, 1]);

  return (
    <section ref={ref} className={styles.genie} aria-labelledby="genie-title">
      <div className={styles.sticky}>
        <motion.div className={styles.picture} style={{ clipPath, opacity: fade }} aria-hidden="true">
          <motion.div className={styles.photo} style={{ y: photoY, scale: photoScale }}>
            <Photo id="pouring-batter" sizes="100vw" position="50% 45%" />
          </motion.div>
          <span className={styles.shade} />
        </motion.div>

        <motion.div className={styles.first} style={{ opacity: firstOpacity, y: firstY }}>
          <p className={styles.kicker}>Every cake is made to order</p>
          <h2 id="genie-title" className={styles.title}>
            Freshly baked for your order.
          </h2>
        </motion.div>

        <motion.p className={styles.second} style={{ opacity: secondOpacity, y: secondY }}>
          Then filled, covered and decorated by hand.
        </motion.p>

        <motion.span className={styles.drop} style={{ scale: dropScale }} aria-hidden="true" />
      </div>
    </section>
  );
}
