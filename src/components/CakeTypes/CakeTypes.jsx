import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CakeArt from '@/components/CakeArt/CakeArt';
import products from '@/data/products';
import styles from './CakeTypes.module.css';

/** Home page index of every cake type, each linking to its order page. */
export default function CakeTypes() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="types-title">
      <div className="container">
        <header className={styles.header}>
          <h2 id="types-title" className={`h2 ${styles.title} reveal`}>
            What we bake
          </h2>
          <div className={`${styles.aside} reveal`} style={{ '--reveal-delay': '120ms' }}>
            <p>
              Every cake is made to order. Pick a type to see what goes into it, then send your size, date and design
              on WhatsApp.
            </p>
            <Link href="/shop" className="link">
              Shop all cakes
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </header>

        <ul role="list" className={styles.grid}>
          {products.map((p, i) => (
            <li key={p.slug} className="reveal" style={{ '--reveal-delay': `${(i % 4) * 70}ms` }}>
              <Link href={`/shop/${p.slug}`} className={styles.tile}>
                <span className={styles.art} data-tone={p.group}>
                  <CakeArt type={p.art} className={styles.svg} />
                </span>
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.name}>{p.name}</span>
                <span className={styles.desc}>{p.shortDescription}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
