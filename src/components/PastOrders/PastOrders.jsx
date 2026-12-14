import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import gallery from '@/data/gallery';
import styles from './PastOrders.module.css';

/**
 * Points to the Gallery, the only page with real photos of past orders.
 * The home page itself stays photo-free.
 */
export default function PastOrders() {
  return (
    <section className={`${styles.section} scallop-top scallop-bottom`} aria-labelledby="past-title">
      <div className={`container ${styles.grid}`}>
        <p className={styles.count} aria-hidden="true">
          {gallery.length}
        </p>
        <div className={styles.copy}>
          <p className={`${styles.kicker} reveal`}>Past orders</p>
          <h2 id="past-title" className={`h2 ${styles.title} reveal`}>
            See cakes we have made for real celebrations
          </h2>
          <p className={`${styles.text} reveal`}>
            Our gallery has {gallery.length} photos of past orders from our Instagram: birthday and anniversary cakes,
            cupcakes and brownie boxes. Show us one you like when you order.
          </p>
          <div className={`${styles.actions} reveal`}>
            <Link href="/gallery" className="btn btn-light">
              Open the gallery
              <ArrowRight className="btn-arrow" aria-hidden="true" />
            </Link>
            <a
              href={business.social.instagram}
              className="btn btn-outline-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={18} />
              {business.social.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
