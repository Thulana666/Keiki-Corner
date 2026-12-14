'use client';

import { useId, useMemo, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Expand } from 'lucide-react';
import Lightbox from '@/components/Lightbox/Lightbox';
import products from '@/data/products';
import useRipple from './useRipple';
import styles from './GalleryGrid.module.css';

/** Replace the ?type= value without adding a history entry. */
function setTypeParam(value) {
  const next = new URLSearchParams(window.location.search);
  if (!value || value === 'all') next.delete('type');
  else next.set('type', value);
  const qs = next.toString();
  window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
}

/**
 * Masonry photo grid of past orders. Every tile opens the lightbox.
 * Chips filter by cake type; the choice lives in the URL (?type=ribbon-cake)
 * so each shop page can link straight to its own past orders.
 * Must be rendered inside <Suspense> (it reads the search params).
 */
export default function GalleryGrid({ items }) {
  const params = useSearchParams();
  const types = useMemo(() => products.filter((p) => items.some((i) => i.types.includes(p.slug))), [items]);
  const typeParam = params.get('type');
  const filter = types.some((t) => t.slug === typeParam) ? typeParam : 'all';
  const [index, setIndex] = useState(null);
  const rippleId = `ripple${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const ripple = useRipple(rippleId);

  const visible = useMemo(
    () => (filter === 'all' ? items : items.filter((item) => item.types.includes(filter))),
    [items, filter],
  );

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter photos by cake type">
        <button type="button" className="chip" aria-pressed={filter === 'all'} onClick={() => setTypeParam('all')}>
          All <span className="chip-count">{items.length}</span>
        </button>
        {types.map((t) => (
          <button
            key={t.slug}
            type="button"
            className="chip"
            aria-pressed={filter === t.slug}
            onClick={() => setTypeParam(t.slug)}
          >
            {t.name} <span className="chip-count">{items.filter((i) => i.types.includes(t.slug)).length}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos
      </p>

      {/* The warm-air ripple used on the photo under the pointer (useRipple.js) */}
      <svg className={styles.defs} aria-hidden="true" focusable="false">
        <filter id={rippleId} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.017" numOctaves="2" seed="4" result="air" />
          <feDisplacementMap in="SourceGraphic" in2="air" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <ul role="list" className={styles.grid}>
        {visible.map((item, i) => (
          <li key={item.src} className={styles.cell}>
            <button
              type="button"
              className={styles.tile}
              onClick={() => setIndex(i)}
              onPointerMove={ripple.onPointerMove}
              onPointerLeave={ripple.onPointerLeave}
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
                loading={i < 4 ? 'eager' : undefined}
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
