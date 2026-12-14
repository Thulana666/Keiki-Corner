import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard/ProductCard';
import { getProduct } from '@/data/products';
import copy from '@/data/site-copy';
import styles from './FeaturedProducts.module.css';

export default function FeaturedProducts() {
  const items = copy.home.featured.map(getProduct).filter(Boolean);
  const [lead, ...rest] = items;

  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <header className={styles.header}>
          <h2 id="featured-title" className={`h2 ${styles.title} reveal`}>
            Cakes our customers have ordered
          </h2>
          <div className={`${styles.aside} reveal`} style={{ '--reveal-delay': '120ms' }}>
            <p>
              Every one of these was made for a real celebration and posted on our Instagram. Order the same design, or
              ask for it in your own colours, name and number.
            </p>
            <Link href="/shop" className="link">
              Shop all cakes
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </header>

        <div className={styles.grid}>
          {lead && (
            <div className={`${styles.lead} reveal`}>
              <ProductCard product={lead} size="large" />
            </div>
          )}
          {rest.map((product, i) => (
            <div key={product.slug} className={`${styles.item} reveal`} style={{ '--reveal-delay': `${(i + 1) * 90}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
