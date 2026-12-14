'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getProduct } from '@/data/products';
import styles from './Lightbox.module.css';

/**
 * Full-screen photo viewer.
 * Keyboard: Esc closes, ←/→ move. Touch: swipe left/right.
 * Focus moves into the dialog on open and returns to the opener on close.
 */
const subscribe = () => () => {};

export default function Lightbox({ items, index, onClose, onChange }) {
  // True only in the browser, without a hydration mismatch.
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const open = index !== null && index >= 0;
  const [direction, setDirection] = useState(0);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const item = open ? items[index] : null;
  const orderType = item?.types?.length ? getProduct(item.types[0]) : null;

  const go = useCallback(
    (step) => {
      setDirection(step);
      onChange((index + step + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return undefined;
    openerRef.current = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      openerRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog
        const focusable = dialogRef.current?.querySelectorAll('button, a[href]');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, go, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dialogRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className={styles.top}>
            <p className={styles.counter} aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button ref={closeRef} type="button" className={`liquid-glass liquid-glass-dark ${styles.iconBtn}`} onClick={onClose} aria-label="Close photo viewer">
              <X size={22} strokeWidth={1.6} />
            </button>
          </div>

          <div className={styles.stage} onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={item.src}
                className={styles.slide}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                drag={items.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1);
                  else if (info.offset.x > 70) go(-1);
                }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1000px) 70vw, 94vw"
                  className={styles.img}
                  draggable={false}
                  placeholder={item.blurDataURL ? 'blur' : 'empty'}
                  blurDataURL={item.blurDataURL}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {items.length > 1 && (
            <>
              <button type="button" className={`liquid-glass liquid-glass-dark ${styles.iconBtn} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous photo">
                <ChevronLeft size={26} strokeWidth={1.5} />
              </button>
              <button type="button" className={`liquid-glass liquid-glass-dark ${styles.iconBtn} ${styles.next}`} onClick={() => go(1)} aria-label="Next photo">
                <ChevronRight size={26} strokeWidth={1.5} />
              </button>
            </>
          )}

          <div className={styles.captionWrap}>
            <div className={`liquid-glass liquid-glass-dark ${styles.caption}`}>
            <p className={styles.title}>{item.title}</p>
            <p className={styles.alt}>{item.alt}</p>
            {orderType && (
              <Link href={`/shop/${orderType.slug}`} className={styles.productLink} onClick={onClose}>
                Order {orderType.name.toLowerCase()}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
