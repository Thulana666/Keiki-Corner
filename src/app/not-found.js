import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Photo from '@/components/Photo/Photo';
import SugarGlass from '@/components/SugarGlass/SugarGlass';
import styles from './status-page.module.css';

export const metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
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
        {/* A pane of sugar glass breaks away from the photo; tap to set another. */}
        <div className={styles.frameWrap} aria-hidden="true">
          <SugarGlass className={styles.frame}>
            <Photo id="baking-tools" sizes="(min-width: 800px) 352px, 90vw" position="40% 50%" priority />
          </SugarGlass>
        </div>
      </div>
    </section>
  );
}
