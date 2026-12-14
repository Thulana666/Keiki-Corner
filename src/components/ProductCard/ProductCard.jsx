import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { getCategory } from '@/data/categories';
import { whatsappLink, quickEnquiry } from '@/lib/whatsapp';
import { formatPrice, availabilityLabel } from '@/lib/format';
import styles from './ProductCard.module.css';

/**
 * Product tile: photo first, then name, a one-line description, price (or
 * "Price on request") and two actions. `size="large"` is used for the lead
 * item in editorial grids.
 */
export default function ProductCard({ product, size = 'regular', sizes, headingLevel = 3, eager = false }) {
  const image = product.images[0];
  const category = getCategory(product.category);
  const Heading = `h${headingLevel}`;
  const href = `/shop/${product.slug}`;

  return (
    <article className={styles.card} data-size={size}>
      <div className={styles.media}>
        <div className={styles.frame}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes || (size === 'large' ? '(min-width: 1000px) 46vw, 92vw' : '(min-width: 1000px) 23vw, (min-width: 600px) 45vw, 92vw')}
            placeholder="blur"
            blurDataURL={image.blurDataURL}
            loading={eager ? 'eager' : undefined}
            className={styles.img}
          />
        </div>
        {product.images.length > 1 && (
          <span className={styles.count} aria-hidden="true">
            1 / {product.images.length}
          </span>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{category?.short}</span>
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
            View details
            <ArrowRight aria-hidden="true" />
          </Link>
          <a
            href={whatsappLink(quickEnquiry(product.name))}
            className={styles.order}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon size={16} />
            Order
          </a>
        </div>
      </div>
    </article>
  );
}
