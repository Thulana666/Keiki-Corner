'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard/ProductCard';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import categories, { getCategory } from '@/data/categories';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './ShopBrowser.module.css';

const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest first' },
  { id: 'name', label: 'Name, A to Z' },
];

const normalise = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '');

function searchText(p) {
  return normalise(
    [
      p.name,
      p.captionTitle,
      p.shortDescription,
      p.description,
      ...p.details.map((d) => d.value),
      ...p.categories.map((c) => getCategory(c)?.name ?? ''),
    ].join(' '),
  );
}

/** Replace one query-string value without adding a history entry. */
function setParam(key, value, fallback) {
  const next = new URLSearchParams(window.location.search);
  if (!value || value === fallback) next.delete(key);
  else next.set(key, value);
  const qs = next.toString();
  window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
}

/**
 * Shop listing with search, category filter and sort.
 * Category and sort live in the URL (?category=chocolate&sort=newest) so
 * links from the footer and the home page open the right view.
 */
export default function ShopBrowser({ products }) {
  const params = useSearchParams();
  const categoryParam = params.get('category');
  const sortParam = params.get('sort');
  const category = categories.some((c) => c.id === categoryParam) ? categoryParam : 'all';
  const sort = SORTS.some((s) => s.id === sortParam) ? sortParam : 'featured';
  const [query, setQuery] = useState(() => params.get('q') ?? '');

  const index = useMemo(() => new Map(products.map((p) => [p.slug, searchText(p)])), [products]);

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, products.filter((p) => p.categories.includes(c.id)).length])),
    [products],
  );

  const results = useMemo(() => {
    const terms = normalise(query.trim()).split(/\s+/).filter(Boolean);
    const list = products.filter(
      (p) =>
        (category === 'all' || p.categories.includes(category)) &&
        terms.every((t) => index.get(p.slug).includes(t)),
    );
    if (sort === 'newest') return [...list].sort((a, b) => b.postedOn.localeCompare(a.postedOn));
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    // Featured: signature cakes, then featured, then the rest in catalogue order.
    const rank = (p) => (p.signature ? 0 : p.featured ? 1 : 2);
    return [...list].sort((a, b) => rank(a) - rank(b));
  }, [products, category, sort, query, index]);

  const onQuery = useCallback((value) => {
    setQuery(value);
    setParam('q', value.trim(), '');
  }, []);

  const clearAll = () => {
    setQuery('');
    window.history.replaceState(null, '', window.location.pathname);
  };

  const activeCategory = category === 'all' ? null : getCategory(category);
  const filtered = Boolean(activeCategory || query.trim());

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.toolbar}>
        <div className={styles.chips} role="group" aria-label="Filter by category">
          <button
            type="button"
            className="chip"
            aria-pressed={category === 'all'}
            onClick={() => setParam('category', null)}
          >
            All cakes <span className="chip-count">{products.length}</span>
          </button>
          {categories
            .filter((c) => counts[c.id] > 0)
            .map((c) => (
              <button
                key={c.id}
                type="button"
                className="chip"
                aria-pressed={category === c.id}
                onClick={() => setParam('category', c.id)}
              >
                {c.short} <span className="chip-count">{counts[c.id]}</span>
              </button>
            ))}
        </div>

        <div className={styles.search}>
          <label htmlFor="shop-search" className="sr-only">
            Search cakes
          </label>
          <Search className={styles.searchIcon} aria-hidden="true" />
          <input
            id="shop-search"
            type="search"
            className={`input ${styles.searchInput}`}
            placeholder="Search: teddy, flowers, chocolate…"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
          />
          {query && (
            <button type="button" className={styles.clear} onClick={() => onQuery('')} aria-label="Clear search">
              <X aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className={styles.status}>
        <div className={styles.statusText}>
          <p aria-live="polite">
            {results.length === products.length
              ? `${results.length} designs`
              : `Showing ${results.length} of ${products.length} designs`}
            {activeCategory && <span className={styles.statusCat}> in {activeCategory.name}</span>}
          </p>
          {filtered && (
            <button type="button" className={styles.reset} onClick={clearAll}>
              Clear filters
            </button>
          )}
        </div>
        <div className={styles.sort}>
          <label htmlFor="shop-sort" className={styles.sortLabel}>
            Sort
          </label>
          <select
            id="shop-sort"
            className={`select ${styles.sortSelect}`}
            value={sort}
            onChange={(e) => setParam('sort', e.target.value, 'featured')}
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {activeCategory && <p className={styles.blurb}>{activeCategory.blurb}</p>}

      {results.length > 0 ? (
        <ul role="list" className={styles.grid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((product, i) => (
              <motion.li
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard
                  product={product}
                  headingLevel={2}
                  eager={i < 3}
                  sizes="(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 92vw"
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className={styles.empty}>
          <h2 className="h3">
            {query.trim() ? `Nothing matches “${query.trim()}”` : 'No cakes in this category yet'}
          </h2>
          <p>
            Every Keiki Corner cake is made to order, so the shop only shows designs we have already made. Describe what
            you have in mind and we’ll tell you what’s possible.
          </p>
          <div className={styles.emptyActions}>
            <a href={whatsappLink(generalEnquiry)} className="btn" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              Ask on WhatsApp
            </a>
            <Link href="/custom-cakes" className="btn btn-outline">
              Plan a custom cake
            </Link>
            <button type="button" className={styles.reset} onClick={clearAll}>
              Clear filters
            </button>
          </div>
        </div>
      )}
    </MotionConfig>
  );
}
