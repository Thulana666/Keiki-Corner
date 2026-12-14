'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import categories from '@/data/categories';
import { productsInCategory } from '@/data/products';
import { photo } from '@/data/photos';
import styles from './CategorySection.module.css';

/**
 * Shop by category. On wide screens it is an index of large names; the photo
 * for whichever name is hovered or focused fills the panel beside it.
 * On phones it becomes a swipeable row of photo tiles.
 */
export default function CategorySection() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active);
  const cover = photo(current.cover);

  return (
    <section className={`section ${styles.section}`} aria-labelledby="categories-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.listCol}>
          <p className="kicker reveal">Shop by occasion</p>
          <h2 id="categories-title" className={`h2 ${styles.title} reveal`}>
            Find the cake for the day you&rsquo;re planning
          </h2>

          <ol role="list" className={styles.list}>
            {categories.map((cat, i) => {
              const count = productsInCategory(cat.id).length;
              return (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className={styles.row}
                    data-active={cat.id === active}
                    onMouseEnter={() => setActive(cat.id)}
                    onFocus={() => setActive(cat.id)}
                  >
                    <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={styles.name}>{cat.name}</span>
                    <span className={styles.count}>
                      {count} {count === 1 ? 'design' : 'designs'}
                    </span>
                    <ArrowUpRight className={styles.arrow} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.preview} aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={current.id}
              className={styles.previewInner}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={cover.src} alt="" fill sizes="40vw" className={styles.previewImg} />
            </motion.div>
          </AnimatePresence>
          <p className={styles.blurb}>{current.blurb}</p>
        </div>

        {/* Phone layout: swipeable photo tiles */}
        <ul role="list" className={styles.tiles}>
          {categories.map((cat) => {
            const img = photo(cat.cover);
            return (
              <li key={cat.id}>
                <Link href={`/shop?category=${cat.id}`} className={styles.tile}>
                  <span className={styles.tileImg}>
                    <Image src={img.src} alt="" fill sizes="70vw" />
                  </span>
                  <span className={styles.tileName}>{cat.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
