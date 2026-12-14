'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { whatsappLink } from '@/lib/whatsapp';
import { useMedia } from '@/lib/use-media';
import { breakIntoSnow } from './breakIntoSnow';
import { visit } from './storage';
import styles from './SeasonPopup.module.css';

/** How long the page shows on its own before the pop-up opens. */
const OPEN_AFTER_MS = 1600;
const RADIUS = 22; // the picture's rounded corners, as in the CSS

/**
 * A season's picture (src/data/seasons.js `popup`), shown once per visit a
 * moment after the page opens, with a real WhatsApp order button. Closing it
 * (the cross, Escape or a click outside) breaks the picture into snow,
 * unless the visitor asks for reduced motion.
 */
export default function SeasonPopup({ season }) {
  const storeKey = `kc-popup-${season.id}`;
  const [closed, setClosed] = useState(() => visit.get(storeKey) === 'closed');
  const onClosed = useCallback(() => {
    visit.set(storeKey, 'closed');
    setClosed(true);
  }, [storeKey]);
  if (closed) return null;
  return <PopupDialog popup={season.popup} onClosed={onClosed} />;
}

function PopupDialog({ popup, onClosed }) {
  const dialogRef = useRef(null);
  const imgRef = useRef(null);
  const closeRef = useRef(null);
  const closing = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  const link = whatsappLink(popup.order.message);
  const area = popup.order.area;

  useEffect(() => {
    const id = setTimeout(() => setTimeUp(true), OPEN_AFTER_MS);
    return () => clearTimeout(id);
  }, []);

  // Open once the picture is ready, so it never appears half-loaded
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!loaded || !timeUp || !dialog || dialog.open) return;
    dialog.showModal();
    // Start on the close button, not the clickable ribbon on the picture
    closeRef.current?.focus();
  }, [loaded, timeUp]);

  const close = useCallback(
    (origin) => {
      const dialog = dialogRef.current;
      if (!dialog?.open || closing.current) return;
      closing.current = true;
      const img = imgRef.current;
      if (!reduce && img) {
        let from = origin;
        if (!from) {
          const r = closeRef.current.getBoundingClientRect();
          from = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
        // Draws the picture onto its own layer first, so closing the dialog
        // below shows no gap.
        breakIntoSnow(img, from, { veil: styles.veil, canvas: styles.shatter, radius: RADIUS });
      }
      dialog.close();
      onClosed();
    },
    [reduce, onClosed],
  );

  const onClickDialog = (e) => {
    // A click on the dimmed page around the picture
    if (e.target !== dialogRef.current) return;
    const r = imgRef.current.getBoundingClientRect();
    close({
      x: Math.min(r.right, Math.max(r.left, e.clientX)),
      y: Math.min(r.bottom, Math.max(r.top, e.clientY)),
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={popup.label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={onClickDialog}
    >
      <div className={styles.panel} style={{ '--ratio': popup.width / popup.height }}>
        <div className={styles.frame}>
          <Image
            ref={imgRef}
            src={popup.src}
            width={popup.width}
            height={popup.height}
            alt={popup.alt}
            sizes="(min-width: 560px) 480px, 92vw"
            quality={85}
            loading="eager"
            draggable={false}
            className={styles.img}
            onLoad={() => setLoaded(true)}
          />
          {area && (
            // The order ribbon drawn on the picture works too; the real,
            // focusable link is the button below.
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.hotspot}
              style={{ left: `${area.left}%`, top: `${area.top}%`, width: `${area.width}%`, height: `${area.height}%` }}
              tabIndex={-1}
              aria-hidden="true"
            />
          )}
          <button
            ref={closeRef}
            type="button"
            className={`liquid-glass glass-lens ${styles.close}`}
            onClick={() => close()}
            aria-label="Close"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>
        <a href={link} className={`btn btn-light ${styles.order}`} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {popup.order.label}
        </a>
      </div>
    </dialog>
  );
}
