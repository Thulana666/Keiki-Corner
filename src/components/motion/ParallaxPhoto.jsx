'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Photo from '@/components/Photo/Photo';

/**
 * A Photo that drifts more slowly than its frame while the page scrolls,
 * so the frame reads as a window onto a deeper picture. The photo is drawn
 * `amount` percent taller than the frame to leave room for the drift.
 * The parent frame must be positioned and clip its contents.
 */
export default function ParallaxPhoto({ amount = 9, ...photo }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : [`-${amount / 2}%`, `${amount / 2}%`]);

  return (
    <motion.div
      ref={ref}
      style={{ position: 'absolute', inset: `-${amount}% 0`, y }}
    >
      <Photo {...photo} />
    </motion.div>
  );
}
