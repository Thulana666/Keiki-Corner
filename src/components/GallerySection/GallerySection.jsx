import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GalleryGrid from '@/components/GalleryGrid/GalleryGrid';
import gallery, { homeGalleryIds } from '@/data/gallery';
import styles from './GallerySection.module.css';

export default function GallerySection() {
  const items = homeGalleryIds.map((id) => gallery.find((g) => g.id === id)).filter(Boolean);

  return (
    <section className={`section ${styles.section}`} aria-labelledby="gallery-title">
      <div className="container">
        <header className={styles.header}>
          <h2 id="gallery-title" className="h2 reveal">
            From the Keiki Corner table
          </h2>
          <p className={`${styles.text} reveal`}>
            Close-ups of the fondant work, piping and finishing. Tap any photo to see it larger.
          </p>
          <Link href="/gallery" className={`link ${styles.more}`}>
            See the full gallery
            <ArrowRight aria-hidden="true" />
          </Link>
        </header>
        <GalleryGrid items={items} variant="preview" />
      </div>
    </section>
  );
}
