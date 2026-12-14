'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, Flower2, RotateCcw, ScanEye, Snowflake, Sparkles } from 'lucide-react';
import CakeArt from '@/components/CakeArt/CakeArt';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { getCategory } from '@/data/categories';
import { nameInText } from '@/data/products';
import { seasonById, seasonMonths } from '@/lib/season-dates';
import { whatsappLink, quickEnquiry } from '@/lib/whatsapp';
import { formatPrice, availabilityLabel } from '@/lib/format';
import { useFinePointer } from '@/lib/use-media';
import styles from './ProductCard.module.css';

const tiltSpring = { stiffness: 220, damping: 20, mass: 0.6 };
const SEASON_ICON = { snow: Snowflake, petals: Flower2, fireworks: Sparkles };

/**
 * Cake type tile: drawing first, then name, a one-line description, price
 * (or "Price on request") and two actions. Everything needed to choose is
 * on the front.
 *
 * The drawing is also a button: it turns the card over (a 3D flip) to a
 * quick look on the back with the full description, what goes into the
 * cake, the price and a path straight to ordering. The card leans towards
 * the pointer on a mouse or trackpad. Esc or "Turn back" flips it again.
 */
export default function ProductCard({ product, headingLevel = 3 }) {
  const group = getCategory(product.group);
  const season = product.season ? seasonById(product.season) : null;
  const SeasonIcon = season ? SEASON_ICON[season.effect] : null;
  const Heading = `h${headingLevel}`;
  const href = `/shop/${product.slug}`;
  const backId = useId();
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const rotateX = useSpring(0, tiltSpring);
  const rotateY = useSpring(0, tiltSpring);
  const frontButton = useRef(null);
  const backButton = useRef(null);
  const moved = useRef(false);

  // Move focus to the face that is showing, but only after a flip.
  useEffect(() => {
    if (!moved.current) return undefined;
    const id = setTimeout(() => (flipped ? backButton : frontButton).current?.focus({ preventScroll: true }), 80);
    return () => clearTimeout(id);
  }, [flipped]);

  const flip = (value) => {
    moved.current = true;
    rotateX.set(0);
    rotateY.set(0);
    setFlipped(value);
  };

  const onPointerMove = (e) => {
    if (!fine || reduce || flipped) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(x * 9);
    rotateX.set(-y * 7);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <article className={styles.card} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div className={styles.tilt} style={{ rotateX, rotateY }}>
        <div className={styles.flipper} data-flipped={flipped}>
          {/* ---------- Front ---------- */}
          <div className={`${styles.face} ${styles.front}`} inert={flipped}>
            <button
              ref={frontButton}
              type="button"
              className={styles.frame}
              data-tone={product.group}
              onClick={() => flip(true)}
              aria-expanded={flipped}
              aria-controls={backId}
              aria-label={`Quick look at ${nameInText(product)}`}
            >
              <CakeArt type={product.art} className={styles.art} />
              <span className={`liquid-glass ${styles.peek}`} aria-hidden="true">
                <ScanEye size={15} strokeWidth={1.7} />
                Quick look
              </span>
            </button>
            {season && (
              <p className={styles.season}>
                {SeasonIcon && <SeasonIcon size={14} strokeWidth={1.8} aria-hidden="true" />}
                {seasonMonths(season)} only
              </p>
            )}

            <div className={styles.body}>
              <p className={styles.meta}>
                <span>{group?.name}</span>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.availability}>{availabilityLabel(product.availability)}</span>
              </p>
              <Heading className={styles.name}>
                <Link href={href}>{product.name}</Link>
              </Heading>
              <p className={styles.desc}>{product.shortDescription}</p>
              <p className={styles.price}>{formatPrice(product.price)}</p>
              <div className={styles.actions}>
                <Link href={href} className="link">
                  View and order
                  <ArrowRight aria-hidden="true" />
                </Link>
                <a
                  href={whatsappLink(quickEnquiry(product.name))}
                  className={styles.order}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask about ${nameInText(product)} on WhatsApp`}
                >
                  <WhatsAppIcon size={16} />
                  Ask
                </a>
              </div>
            </div>
          </div>

          {/* ---------- Back: quick look ---------- */}
          <div
            id={backId}
            className={`${styles.face} ${styles.back}`}
            data-tone={product.group}
            inert={!flipped}
            role="region"
            aria-label={`${product.name}: quick look`}
            onKeyDown={(e) => e.key === 'Escape' && flip(false)}
          >
            <span className={styles.backArt} aria-hidden="true">
              <CakeArt type={product.art} className={styles.backSvg} />
            </span>
            <div className={`liquid-glass ${styles.sheet}`}>
              <div className={styles.sheetHead}>
                <p className={styles.sheetName}>{product.name}</p>
                <button
                  ref={backButton}
                  type="button"
                  className={styles.turn}
                  onClick={() => flip(false)}
                  aria-label="Turn back to the drawing"
                >
                  <RotateCcw size={16} strokeWidth={1.7} />
                </button>
              </div>
              <p className={styles.sheetText}>{product.description}</p>
              {product.details?.length > 0 && (
                <dl className={styles.sheetDetails}>
                  {product.details.map((d) => (
                    <div key={d.label}>
                      <dt>{d.label}</dt>
                      <dd>{d.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className={styles.sheetPrice}>{formatPrice(product.price)}</p>
              <div className={styles.sheetActions}>
                <a
                  href={whatsappLink(quickEnquiry(product.name))}
                  className="btn btn-small"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={16} />
                  Order on WhatsApp
                </a>
                <Link href={href} className="link">
                  Full details
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
