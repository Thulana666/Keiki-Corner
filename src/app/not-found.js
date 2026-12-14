import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { photo } from '@/data/photos';
import styles from './status-page.module.css';

export const metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  const img = photo('rose-cupcakes-5');
  return (
    <section className={`section ${styles.page}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="kicker">404</p>
          <h1 className="h1">We couldn’t find that page.</h1>
          <p className="lead">It may have moved, or the link may be mistyped. The cakes are still here.</p>
          <div className={styles.actions}>
            <Link href="/shop" className="btn">
              Shop cakes
              <ArrowRight className="btn-arrow" aria-hidden="true" />
            </Link>
            <Link href="/" className="btn btn-outline">
              Back to home
            </Link>
          </div>
        </div>
        <div className={styles.frame}>
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 800px) 30vw, 70vw" className={styles.img} />
        </div>
      </div>
    </section>
  );
}
