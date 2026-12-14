import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CakeArt from '@/components/CakeArt/CakeArt';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { getCategory } from '@/data/categories';
import { whatsappLink, quickEnquiry } from '@/lib/whatsapp';
import { formatPrice, availabilityLabel } from '@/lib/format';
import styles from './ProductCard.module.css';

/**
 * Cake type tile: drawing first, then name, a one-line description, price
 * (or "Price on request") and two actions.
 */
export default function ProductCard({ product, headingLevel = 3 }) {
  const group = getCategory(product.group);
  const Heading = `h${headingLevel}`;
  const href = `/shop/${product.slug}`;

  return (
    <article className={styles.card}>
      <div className={styles.frame} data-tone={product.group}>
        <CakeArt type={product.art} className={styles.art} />
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{group?.name}</span>
          <span className={styles.dot} aria-hidden="true" />
          <span className={styles.availability}>{availabilityLabel(product.availability)}</span>
        </p>
        <Heading className={styles.name}>
          <Link href={href}>{product.name}</Link>
        </Heading>
        <p className={styles.desc}>{product.shortDescription}</p>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <div className={styles.actions}>
          <Link href={href} className="link">
            View and order
            <ArrowRight aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink(quickEnquiry(product.name))}
            className={styles.order}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask about ${product.name.toLowerCase()} on WhatsApp`}
          >
            <WhatsAppIcon size={16} />
            Ask
          </a>
        </div>
      </div>
    </article>
  );
}
