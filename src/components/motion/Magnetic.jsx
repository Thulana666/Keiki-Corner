'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useFinePointer } from '@/lib/use-media';

const spring = { stiffness: 260, damping: 18, mass: 0.6 };

/**
 * Wraps a button or link so it leans towards the cursor while the pointer
 * is over it, then springs back when it leaves. The label inside moves a
 * little further than the button, which gives the pull some depth.
 * Mouse and trackpad only; touch and reduced motion get the plain button.
 */
export default function Magnetic({ children, strength = 0.32, className }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const ix = useTransform(sx, (v) => v * 0.35);
  const iy = useTransform(sy, (v) => v * 0.35);
  const active = fine && !reduce;

  const onMove = (e) => {
    if (!active) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className={className}
      style={{ display: 'inline-flex', x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <motion.span style={{ display: 'inline-flex', x: ix, y: iy }}>{children}</motion.span>
    </motion.span>
  );
}
