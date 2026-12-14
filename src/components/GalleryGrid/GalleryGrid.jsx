'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Expand } from 'lucide-react';
import Lightbox from '@/components/Lightbox/Lightbox';
import categories from '@/data/categories';
import styles from './GalleryGrid.module.css';

/**
 * Masonry photo grid. Every tile opens the lightbox.
 * With `filterable`, category chips appear above (only categories with photos).
 */
export default function GalleryGrid({ items, filterable = false, variant = 'masonry' }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(null);

  const available = useMemo(
    () => categories.filter((c) => items.some((item) => item.categories.includes(c.id))),
    [items],
  );

  const visible = useMemo(
    () => (filter === 'all' ? items : items.filter((item) => item.categories.includes(filter))),
    [items, filter],
  );

  return (
    <>
      {filterable && (
        <div className={styles.filters} role="group" aria-label="Filter photos by category">
          <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All <span className="chip-count">{items.length}</span>
          </button>
          {available.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.short}{' '}
              <span className="chip-count">{items.filter((i) => i.categories.includes(c.id)).length}</span>
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos
      </p>

      <ul role="list" className={styles.grid} data-variant={variant}>
        {visible.map((item, i) => (
          <li key={item.src} className={`${styles.cell} reveal`} style={{ '--reveal-delay': `${(i % 4) * 70}ms` }}>
            <button
              type="button"
              className={styles.tile}
              onClick={() => setIndex(i)}
              aria-label={`Open photo: ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw"
                placeholder="blur"
                blurDataURL={item.blurDataURL}
                className={styles.img}
              />
              <span className={styles.hover} aria-hidden="true">
                <span className={styles.hoverTitle}>{item.title}</span>
                <Expand size={18} strokeWidth={1.6} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={visible} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
