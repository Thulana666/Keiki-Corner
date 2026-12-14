import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import products from '@/data/products';
import styles from './InstagramGallery.module.css';

/** Six recent posts, each linking to the original post on Instagram. */
export default function InstagramGallery() {
  const posts = [...products]
    .filter((p) => p.source?.includes('instagram.com'))
    .sort((a, b) => b.postedOn.localeCompare(a.postedOn))
    .slice(0, 6);

  return (
    <section className="section" aria-labelledby="instagram-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${styles.handle} reveal`}>
            <InstagramIcon size={22} />
            {business.social.instagramHandle}
          </p>
          <h2 id="instagram-title" className="h2 reveal">
            Follow our sweet journey
          </h2>
          <p className={`${styles.text} reveal`}>
            We post our cakes on Instagram. Send a DM there, or save a design you like and show it to us when you
            order.
          </p>
          <a
            href={business.social.instagram}
            className="btn btn-outline reveal"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            Follow on Instagram
          </a>
        </div>

        <ul role="list" className={styles.posts}>
          {posts.map((p, i) => {
            const img = p.images[0];
            return (
              <li key={p.slug} className="reveal" style={{ '--reveal-delay': `${i * 60}ms` }}>
                <a
                  href={p.source}
                  className={styles.post}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${p.name} on Instagram (opens in a new tab)`}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1000px) 18vw, 31vw" className={styles.img} />
                  <span className={styles.overlay} aria-hidden="true">
                    <ArrowUpRight size={22} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
