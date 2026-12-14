'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import CakeArt from '@/components/CakeArt/CakeArt';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { whatsappLink, quickEnquiry } from '@/lib/whatsapp';
import { useSeason } from '@/lib/season';
import styles from './CakeTypes.module.css';

const mod = (n, m) => ((n % m) + m) % m;
const settle = { type: 'spring', stiffness: 150, damping: 24, mass: 0.9 };

/** One card on the cylinder. It fades as it turns away from the front. */
function Face({ product, index, count, step, rot, active, onPick }) {
  const angle = index * step;
  const opacity = useTransform(rot, (r) => {
    const facing = Math.cos(((angle - r) * Math.PI) / 180);
    return 0.18 + 0.82 * Math.max(0, facing) ** 1.6;
  });

  return (
    <motion.div
      className={styles.face}
      style={{ '--angle': `${angle}deg`, opacity }}
      data-active={active}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${count}: ${product.name}`}
    >
      <Link
        href={`/shop/${product.slug}`}
        className={styles.faceLink}
        draggable={false}
        onClick={(e) => onPick(e, index)}
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && onPick(null, index)}
        tabIndex={active ? 0 : -1}
      >
        <span className={styles.faceArt} data-tone={product.group}>
          <CakeArt type={product.art} className={styles.svg} />
        </span>
        <span className={styles.faceNum} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={styles.faceName}>{product.name}</span>
      </Link>
    </motion.div>
  );
}

/**
 * Every cake type stands around an invisible cylinder. Drag or swipe to
 * turn it (it carries on with the speed of the throw and settles on the
 * nearest cake), or use the arrows, the dots or the arrow keys. The cake at
 * the front is described underneath with links to order it; the one at the
 * front opens its page when clicked, and a cake at the side turns to the
 * front first.
 */
export default function CakeCylinder({ products: all }) {
  // A seasonal cake joins the stand, at the front, while its season runs
  const season = useSeason();
  const products = useMemo(() => all.filter((p) => !p.season || p.season === season?.id), [all, season]);
  const count = products.length;
  const step = 360 / count;
  const reduce = useReducedMotion();
  const rot = useMotionValue(0);
  const ringRotate = useTransform(rot, (r) => -r);
  const [active, setActive] = useState(0);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const stageRef = useRef(null);

  useMotionValueEvent(rot, 'change', (r) => {
    const next = mod(Math.round(r / step), count);
    setActive((prev) => (prev === next ? prev : next));
  });

  // Where the stand is turning to, so quick repeated presses add up
  const aim = useRef(0);

  const turnTo = useCallback(
    (target, velocity = 0) => {
      aim.current = target;
      if (reduce) rot.set(target);
      else animate(rot, target, { ...settle, velocity });
    },
    [reduce, rot],
  );

  const goTo = useCallback(
    (index) => {
      const r = rot.get();
      const base = index * step;
      turnTo(base + 360 * Math.round((r - base) / 360));
    },
    [rot, step, turnTo],
  );

  const nudge = useCallback(
    (dir) => {
      const from = rot.isAnimating() ? aim.current : rot.get();
      turnTo((Math.round(from / step) + dir) * step);
    },
    [rot, step, turnTo],
  );

  // A cake at the side turns to the front; the one at the front opens.
  const onPick = (e, index) => {
    if (e && suppressClick.current) {
      e.preventDefault();
      suppressClick.current = false;
      return;
    }
    if (index !== active) {
      e?.preventDefault();
      goTo(index);
    }
  };

  // ---- Drag with momentum ----
  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    rot.stop();
    const width = stageRef.current?.querySelector(`.${styles.face}`)?.offsetWidth || 220;
    drag.current = { id: e.pointerId, x: e.clientX, start: rot.get(), moved: false, perPx: step / width, samples: [] };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      d.moved = true;
      rot.stop();
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const r = d.start - dx * d.perPx;
    rot.set(r);
    d.samples.push({ t: e.timeStamp, r });
    if (d.samples.length > 5) d.samples.shift();
  };

  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.moved) return;
    suppressClick.current = true;
    setTimeout(() => {
      suppressClick.current = false;
    }, 0);
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const dt = last && first ? (last.t - first.t) / 1000 : 0;
    const velocity = dt > 0 ? (last.r - first.r) / dt : 0; // degrees per second
    const projected = rot.get() + velocity * 0.2;
    turnTo(Math.round(projected / step) * step, velocity);
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nudge(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nudge(-1);
    }
  };

  // Keep keyboard focus on the cake at the front as it changes.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage?.contains(document.activeElement)) return;
    const link = stage.querySelectorAll(`.${styles.faceLink}`)[active];
    if (link && document.activeElement !== link) link.focus({ preventScroll: true });
  }, [active]);

  const current = products[active];

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Cake types"
      onKeyDown={onKeyDown}
    >
      <div
        ref={stageRef}
        className={styles.stage}
        style={{ '--count': count, '--rf-base': 0.5 / Math.tan(Math.PI / count) }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className={styles.axis}>
          <motion.div className={styles.ring} style={{ rotateY: ringRotate }}>
            {products.map((p, i) => (
              <Face
                key={p.slug}
                product={p}
                index={i}
                count={count}
                step={step}
                rot={rot}
                active={i === active}
                onPick={onPick}
              />
            ))}
          </motion.div>
        </div>
        <span className={styles.floor} aria-hidden="true" />
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => nudge(-1)} aria-label="Previous cake">
          <ArrowLeft size={20} strokeWidth={1.6} />
        </button>
        <div className={styles.dots}>
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              className={styles.dot}
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button type="button" className={styles.arrow} onClick={() => nudge(1)} aria-label="Next cake">
          <ArrowRight size={20} strokeWidth={1.6} />
        </button>
      </div>

      <div className={styles.detail} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            className={styles.detailInner}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.28 }}
          >
            <h3 className={styles.detailName}>{current.name}</h3>
            <p className={styles.detailDesc}>{current.shortDescription}</p>
            <div className={styles.detailActions}>
              <Link href={`/shop/${current.slug}`} className="link">
                View and order
                <ArrowRight aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(quickEnquiry(current.name))}
                className={styles.ask}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                Ask on WhatsApp
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
