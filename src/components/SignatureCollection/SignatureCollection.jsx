import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { signatureProducts } from '@/data/products';
import { whatsappLink, quickEnquiry } from '@/lib/whatsapp';
import { formatMonth } from '@/lib/format';
import styles from './SignatureCollection.module.css';

export default function SignatureCollection() {
  const items = signatureProducts();

  return (
    <section className={`${styles.section} scallop-top scallop-bottom`} aria-labelledby="signature-title">
      <div className="container">
        <header className={styles.header}>
          <p className={`${styles.kicker} reveal`}>The signature collection</p>
          <h2 id="signature-title" className={`h2 ${styles.title} reveal`}>
            Three cakes that show what Keiki Corner does best
          </h2>
          <p className={`${styles.intro} reveal`}>
            Hand-shaped decoration, careful finishing and a design built around one celebration.
          </p>
        </header>

        <ol role="list" className={styles.list}>
          {items.map((product, i) => {
            const [main, second] = product.images;
            return (
              <li key={product.slug} className={styles.item} data-flip={i % 2 === 1}>
                <div className={`${styles.media} reveal`}>
                  <div className={`${styles.mainImg} zoom-frame`}>
                    <Image
                      src={main.src}
                      alt={main.alt}
                      fill
                      sizes="(min-width: 1000px) 52vw, 92vw"
                      placeholder="blur"
                      blurDataURL={main.blurDataURL}
                    />
                  </div>
                  {second && (
                    <div className={styles.secondImg}>
                      <Image src={second.src} alt={second.alt} fill sizes="(min-width: 1000px) 18vw, 40vw" />
                    </div>
                  )}
                </div>

                <div className={`${styles.text} reveal`} style={{ '--reveal-delay': '120ms' }}>
                  <p className={styles.number}>No. {String(i + 1).padStart(2, '0')}</p>
                  <h3 className={styles.name}>{product.name}</h3>
                  <p className={styles.desc}>{product.description}</p>
                  <dl className={styles.details}>
                    {product.details.map((d) => (
                      <div key={d.label}>
                        <dt>{d.label}</dt>
                        <dd>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className={styles.source}>
                    Posted on our Instagram, {formatMonth(product.postedOn)}
                  </p>
                  <div className={styles.actions}>
                    <a
                      href={whatsappLink(quickEnquiry(product.name))}
                      className="btn btn-light"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon />
                      Order this cake
                    </a>
                    <Link href={`/shop/${product.slug}`} className={styles.more}>
                      View details
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
