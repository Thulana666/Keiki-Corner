'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import SinceStamp from '@/components/SinceStamp/SinceStamp';
import Photo from '@/components/Photo/Photo';
import Magnetic from '@/components/motion/Magnetic';
import DissolvePhotos from './DissolvePhotos';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './Hero.module.css';

// Baking photos shown in turn in the arch (src/data/stock-photos.js)
const ARCH_PHOTOS = [
  { id: 'piping-border', position: '50% 35%' },
  { id: 'spreading-icing', position: '50% 50%' },
  { id: 'piping-cupcake', position: '50% 40%' },
];

// A thrown badge or photo springs home with the speed it was let go at.
const throwSpring = { bounceStiffness: 170, bounceDamping: 11 };
const tiltSpring = { stiffness: 320, damping: 26 };

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const stampRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const smallY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);

  // The pointer gently pushes the loose pieces around, at two depths.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const driftX = useSpring(px, { stiffness: 60, damping: 18 });
  const driftY = useSpring(py, { stiffness: 60, damping: 18 });
  const stampDX = useTransform(driftX, (v) => v * 16);
  const stampDY = useTransform(driftY, (v) => v * 12);
  const sideDX = useTransform(driftX, (v) => v * -10);
  const sideY = useTransform([smallY, driftY], ([s, d]) => s + d * -8);

  // Dragging: the badge spins and the photo leans with the throw's speed.
  const stampX = useMotionValue(0);
  const stampSpin = useSpring(useTransform(useVelocity(stampX), [-2400, 0, 2400], [-70, 0, 70]), tiltSpring);
  const stampTurn = useTransform([stampRotate, stampSpin], ([a, b]) => a + b);
  const sideX = useMotionValue(0);
  const sideLean = useSpring(useTransform(useVelocity(sideX), [-2400, 0, 2400], [-24, 0, 24]), tiltSpring);

  const onPointerMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="hero-title" onPointerMove={onPointerMove}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>
            <span className={styles.kickerRule} aria-hidden="true" />
            {copy.hero.kicker}
          </p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            {copy.hero.titleLines.map((line, i, all) => (
              <span key={line} className={styles.line} style={{ '--i': i }}>
                <span>{line}</span>
                {i < all.length - 1 && ' '}
              </span>
            ))}
          </h1>
          <p className={`lead ${styles.lead}`}>{copy.hero.lead}</p>
          <div className={styles.ctas}>
            <Magnetic className={styles.magnet}>
              <Link href="/shop" className="btn">
                Explore our cakes
                <ArrowRight className="btn-arrow" aria-hidden="true" />
              </Link>
            </Magnetic>
            <Magnetic className={styles.magnet}>
              <a
                href={whatsappLink(generalEnquiry)}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Order on WhatsApp
              </a>
            </Magnetic>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Order by</dt>
              <dd>WhatsApp, call or DM</dd>
            </div>
            <div>
              <dt>Call</dt>
              <dd>
                <a href={`tel:${business.contact.phones[0].tel}`}>{business.contact.phones[0].display}</a>
              </dd>
            </div>
            <div>
              <dt>Pick up from</dt>
              <dd>Waragoda, {business.location.area}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.visual}>
          <motion.div className={styles.archWrap} style={{ y: archY }}>
            <span className={styles.archOutline} aria-hidden="true" />
            <DissolvePhotos photos={ARCH_PHOTOS} sizes="(min-width: 1000px) 420px, (min-width: 600px) 60vw, 85vw" />
            <Link href="/shop" className={`liquid-glass glass-lens ${styles.chip}`}>
              <span className={styles.chipLabel}>Shop</span>
              <span className={styles.chipName}>Our cakes</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Loose pieces: drag or flick them and they spring back. */}
          <motion.div className={styles.stamp} style={{ x: stampDX, y: stampDY }} aria-hidden="true">
            <motion.div
              className={styles.throwable}
              drag={!reduce}
              dragSnapToOrigin
              dragElastic={0.5}
              dragTransition={throwSpring}
              whileDrag={{ scale: 1.08 }}
              style={{ x: stampX, rotate: stampTurn }}
            >
              <SinceStamp />
            </motion.div>
          </motion.div>

          <motion.div className={styles.side} style={{ x: sideDX, y: sideY }} aria-hidden="true">
            <motion.div
              className={`${styles.sideDisc} ${styles.throwable}`}
              drag={!reduce}
              dragSnapToOrigin
              dragElastic={0.5}
              dragTransition={throwSpring}
              whileDrag={{ scale: 1.06 }}
              style={{ x: sideX, rotate: sideLean }}
            >
              <Photo id="flour-eggs" sizes="200px" position="50% 62%" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
