'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import CakeArt from '@/components/CakeArt/CakeArt';
import Logo from '@/components/Logo/Logo';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import { getCategory } from '@/data/categories';
import { yearRoundProducts } from '@/data/products';
import copy from '@/data/site-copy';
import { useMedia } from '@/lib/use-media';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './CakeBook.module.css';

const TURN_MS = 950;

/* ---------- The pages, all from the site's own data ---------- */
function TitlePage() {
  return (
    <div className={`${styles.page} ${styles.title}`}>
      <span className={styles.ornament} aria-hidden="true" />
      <Logo height={110} className={styles.logo} />
      <p className={styles.small}>The cake book</p>
      <h3 className={styles.bookTitle}>{business.tagline}</h3>
      <p className={styles.byline}>
        Cakes by {business.baker}
        <br />
        Waragoda, {business.location.area} · since {business.established}
      </p>
    </div>
  );
}

function IntroPage() {
  return (
    <div className={`${styles.page} ${styles.intro}`}>
      <p className={styles.small}>In our own words</p>
      <blockquote className={styles.quote}>
        <p>&ldquo;{copy.intro.quote}&rdquo;</p>
        <footer>From the Keiki Corner Facebook page</footer>
      </blockquote>
      <p className={styles.note}>Turn the page for every cake we make to order.</p>
    </div>
  );
}

function CakePage({ product, number }) {
  return (
    <div className={`${styles.page} ${styles.cake}`}>
      <p className={styles.small}>
        {String(number).padStart(2, '0')} · {getCategory(product.group)?.name}
      </p>
      <div className={styles.plate} data-tone={product.group} aria-hidden="true">
        <CakeArt type={product.art} className={styles.art} />
      </div>
      <h3 className={styles.cakeName}>{product.name}</h3>
      <p className={styles.text}>{product.description}</p>
      <Link href={`/shop/${product.slug}`} className={styles.pageLink}>
        Order this cake
        <ArrowRight aria-hidden="true" />
      </Link>
    </div>
  );
}

function ProcessPage() {
  return (
    <div className={`${styles.page} ${styles.process}`}>
      <p className={styles.small}>From our Instagram captions</p>
      <h3 className={styles.cakeName}>How a cake comes together</h3>
      <ol className={styles.steps}>
        {copy.story.process.map((step, i) => (
          <li key={step.title}>
            <span className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</span>
            <span>
              <strong>{step.title}</strong>
              {step.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OrderPage() {
  return (
    <div className={`${styles.page} ${styles.order}`}>
      <p className={styles.small}>To order</p>
      <h3 className={styles.cakeName}>Tell us your date, size and design.</h3>
      <p className={styles.text}>
        Every cake is made to order and picked up from Waragoda, {business.location.area}. We confirm the price with you on
        WhatsApp.
      </p>
      <a href={whatsappLink(generalEnquiry)} className="btn btn-small" target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={16} />
        Order on WhatsApp
      </a>
      <p className={styles.contact}>
        <a href={`tel:${business.contact.phones[0].tel}`}>{business.contact.phones[0].display}</a>
        <span aria-hidden="true"> · </span>
        <a href={business.contact.instagram} target="_blank" rel="noopener noreferrer">
          {business.contact.instagramHandle}
        </a>
      </p>
    </div>
  );
}

const PAGES = [
  { key: 'title', render: () => <TitlePage /> },
  { key: 'intro', render: () => <IntroPage /> },
  ...yearRoundProducts.map((p, i) => ({ key: p.slug, render: () => <CakePage product={p} number={i + 1} /> })),
  { key: 'process', render: () => <ProcessPage /> },
  { key: 'order', render: () => <OrderPage /> },
];

/**
 * How the pages sit on paper. Open flat (wide screens): two pages at a
 * time; each leaf carries one page on its front (right) and the next on its
 * back (left). One page at a time (phones): each leaf carries one page and
 * a plain back, and turns away to the left.
 */
function layout(spread) {
  const n = PAGES.length;
  if (spread) {
    const sheets = [];
    for (let p = 1; p < n - 1; p += 2) sheets.push({ front: p, back: p + 1 });
    // With an even number of pages the last one lies on the right;
    // with an odd number the book ends on a left page and a blank right.
    return { sheets, baseLeft: 0, baseRight: n % 2 === 0 ? n - 1 : null, stops: sheets.length + 1 };
  }
  const sheets = Array.from({ length: n - 1 }, (_, p) => ({ front: p, back: null }));
  return { sheets, baseLeft: null, baseRight: n - 1, stops: n };
}

/**
 * The Keiki Corner cake book: every cake type, the brand's own words and how
 * to order, set out like a printed catalogue whose pages turn in 3D.
 *
 * Turn pages with the arrows below it, the arrow keys, a click on the right
 * or left page, or a swipe/drag (the page follows your finger and finishes
 * the turn when you let go). Every page is real text; pages not on show are
 * inert, so keyboard and screen reader users only meet the open spread.
 */
export default function CakeBook() {
  const spread = useMedia('(min-width: 760px)');
  const { sheets, baseLeft, baseRight, stops } = layout(spread);
  const [at, setAt] = useState(0);
  const [turning, setTurning] = useState(null);
  const [peel, setPeel] = useState(null); // { sheet, angle } while dragging
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const timer = useRef(0);
  const bookRef = useRef(null);
  const position = Math.min(at, stops - 1);

  const go = useCallback(
    (next) => {
      const target = Math.max(0, Math.min(stops - 1, next));
      if (target === position) return;
      // The sheet that moves: the next one forward, or the last one back.
      setTurning(target > position ? position : position - 1);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setTurning(null), TURN_MS);
      setAt(target);
    },
    [position, stops],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  const visiblePages = spread ? [2 * position, 2 * position + 1] : [position];
  const shown = (page) => visiblePages.includes(page);

  // ---- Drag or swipe: the page follows the pointer ----
  const onPointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('a, button')) return;
    drag.current = { id: e.pointerId, x: e.clientX, width: bookRef.current.offsetWidth / (spread ? 2 : 1), dx: 0, moved: false };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(d.dx) < 8) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const k = Math.max(-1, Math.min(1, d.dx / d.width));
    if (d.dx < 0 && position < stops - 1) setPeel({ sheet: position, angle: k * 180 });
    else if (d.dx > 0 && position > 0) setPeel({ sheet: position - 1, angle: -180 + k * 180 });
  };

  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    suppressClick.current = true;
    setPeel(null);
    const far = Math.abs(d.dx) > Math.min(90, d.width * 0.25);
    if (far) go(position + (d.dx < 0 ? 1 : -1));
  };

  // A click on a page (not on a link) turns it: right page forward, left back.
  const onClick = (e) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (e.target.closest('a, button')) return;
    const r = bookRef.current.getBoundingClientRect();
    const right = e.clientX > r.left + r.width / 2;
    if (!spread || right) go(position + 1);
    else go(position - 1);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(position + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(position - 1);
    }
  };

  const label = spread
    ? `Pages ${2 * position + 1}${2 * position + 1 < PAGES.length ? `–${2 * position + 2}` : ''} of ${PAGES.length}`
    : `Page ${position + 1} of ${PAGES.length}`;

  const side = (page, which) =>
    page === null ? (
      <div className={`${styles.side} ${styles[which]} ${styles.blank}`} aria-hidden="true" />
    ) : (
      <div className={`${styles.side} ${styles[which]}`} inert={!shown(page)} aria-hidden={!shown(page) || undefined}>
        {PAGES[page].render()}
        <span className={styles.folio} aria-hidden="true">
          {page + 1}
        </span>
      </div>
    );

  return (
    <div className={styles.wrap} role="region" aria-roledescription="book" aria-label="The Keiki Corner cake book" onKeyDown={onKeyDown}>
      <div
        ref={bookRef}
        className={styles.book}
        data-mode={spread ? 'spread' : 'single'}
        data-start={position === 0}
        data-end={position === stops - 1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={onClick}
      >
        {baseLeft !== null && <div className={styles.baseLeft}>{side(baseLeft, 'verso')}</div>}
        <div className={styles.baseRight}>{side(baseRight, 'recto')}</div>

        {sheets.map((sheet, j) => {
          const flipped = j < position;
          const live = peel?.sheet === j;
          let z = flipped ? j + 1 : sheets.length - j + 1;
          if (turning === j || live) z = sheets.length + 5;
          return (
            <div
              key={`${spread}-${sheet.front}`}
              className={styles.leaf}
              data-flipped={flipped}
              data-turning={turning === j}
              style={{
                zIndex: z,
                ...(live ? { transform: `rotateY(${peel.angle}deg)`, transition: 'none' } : null),
              }}
            >
              {side(sheet.front, 'recto')}
              {side(sheet.back, 'verso')}
            </div>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => go(position - 1)} disabled={position === 0} aria-label="Previous page">
          <ArrowLeft size={20} strokeWidth={1.6} />
        </button>
        <p className={styles.count} aria-live="polite">
          {label}
        </p>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => go(position + 1)}
          disabled={position === stops - 1}
          aria-label="Next page"
        >
          <ArrowRight size={20} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
