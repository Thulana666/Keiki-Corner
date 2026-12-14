import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MaskText from '@/components/motion/MaskText';
import products from '@/data/products';
import CakeCylinder from './CakeCylinder';
import styles from './CakeTypes.module.css';

/** Home page index of every cake type, on a turning cylinder. */
export default function CakeTypes() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="types-title">
      <div className="container">
        <header className={styles.header}>
          <MaskText as="h2" id="types-title" className={`h2 ${styles.title}`} text="What we bake" />
          <div className={`${styles.aside} reveal`} style={{ '--reveal-delay': '120ms' }}>
            <p>
              Every cake is made to order. Turn the stand to see each type, then send your size, date and design on
              WhatsApp.
            </p>
            <Link href="/shop" className="link">
              Shop all cakes
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </header>

        <CakeCylinder products={products} />
      </div>
    </section>
  );
}
