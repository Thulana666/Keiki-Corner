'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import SinceStamp from '@/components/SinceStamp/SinceStamp';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { getProduct } from '@/data/products';
import { photo } from '@/data/photos';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './Hero.module.css';

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const stampRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const smallY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const archY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 40]);

  const featured = getProduct(copy.hero.productSlug);
  const main = featured.images[0];
  const side = photo(copy.hero.sidePhoto);

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="hero-title">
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
            <Link href="/shop" className="btn">
              Explore our cakes
              <ArrowRight className="btn-arrow" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink(generalEnquiry)}
              className="btn btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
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
            <div className={styles.arch}>
              <Image
                src={main.src}
                alt={main.alt}
                fill
                sizes="(min-width: 1000px) 38vw, 88vw"
                loading="eager"
                fetchPriority="high"
                placeholder="blur"
                blurDataURL={main.blurDataURL}
                className={styles.archImg}
              />
            </div>
            <Link href={`/shop/${featured.slug}`} className={styles.chip}>
              <span className={styles.chipLabel}>Shown</span>
              <span className={styles.chipName}>{featured.name}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div className={styles.stamp} style={{ rotate: stampRotate }} aria-hidden="true">
            <SinceStamp />
          </motion.div>

          <motion.figure className={styles.side} style={{ y: smallY }}>
            <Image
              src={side.src}
              alt={side.alt}
              fill
              sizes="(min-width: 1000px) 16vw, 36vw"
              placeholder="blur"
              blurDataURL={side.blurDataURL}
              className={styles.sideImg}
            />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
