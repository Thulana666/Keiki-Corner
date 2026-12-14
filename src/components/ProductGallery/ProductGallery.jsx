'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import Lightbox from '@/components/Lightbox/Lightbox';
import styles from './ProductGallery.module.css';

/** Main photo with thumbnails; the main photo opens the full-screen viewer. */
export default function ProductGallery({ images, name }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const current = images[active];
  const items = images.map((img) => ({ ...img, title: name, product: null }));

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.gallery}>
        <button
          type="button"
          className={styles.main}
          onClick={() => setLightbox(active)}
          aria-label={`Enlarge photo ${active + 1} of ${images.length}`}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={current.src}
              className={styles.slide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(min-width: 1000px) 52vw, 100vw"
                placeholder="blur"
                blurDataURL={current.blurDataURL}
                loading={active === 0 ? 'eager' : undefined}
                fetchPriority={active === 0 ? 'high' : undefined}
                className={styles.img}
              />
            </motion.div>
          </AnimatePresence>
          <span className={styles.expand} aria-hidden="true">
            <Expand />
          </span>
        </button>

        {images.length > 1 && (
          <ul role="list" className={styles.thumbs} aria-label="Photos">
            {images.map((img, i) => (
              <li key={img.src}>
                <button
                  type="button"
                  className={styles.thumb}
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1} of ${images.length}`}
                  aria-current={i === active ? 'true' : undefined}
                >
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="96px"
                    placeholder="blur"
                    blurDataURL={img.blurDataURL}
                    className={styles.img}
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </MotionConfig>
  );
}
