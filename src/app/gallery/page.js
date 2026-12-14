import { Suspense } from 'react';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader/PageHeader';
import GalleryGrid from '@/components/GalleryGrid/GalleryGrid';
import FinalCTA from '@/components/FinalCTA/FinalCTA';
import JsonLd from '@/components/JsonLd/JsonLd';
import gallery from '@/data/gallery';
import business from '@/data/business';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { InstagramIcon } from '@/components/icons/BrandIcons';
import gridStyles from '@/components/GalleryGrid/GalleryGrid.module.css';
import styles from './gallery.module.css';

export const metadata = pageMetadata({
  title: 'Gallery',
  description:
    'Photos of past orders from Keiki Corner in Kelaniya: chocolate, butter and ribbon cakes, cupcakes and brownie boxes, from our Instagram.',
  path: '/gallery',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
];

/** The photos as plain HTML, shown before the filters load. */
function GalleryFallback() {
  return (
    <ul role="list" className={gridStyles.grid}>
      {gallery.map((item, i) => (
        <li key={item.src} className={gridStyles.cell}>
          <span className={gridStyles.tile}>
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw"
              placeholder="blur"
              blurDataURL={item.blurDataURL}
              loading={i < 4 ? 'eager' : undefined}
              className={gridStyles.img}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Past orders"
        title="Gallery"
        lead="Cakes, cupcakes and brownie boxes we have made for customers, from our Instagram. Choose a cake type to see only those, or tap a photo to see it larger."
        breadcrumbs={crumbs}
      >
        <a href={business.social.instagram} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
          <InstagramIcon size={18} />
          More on {business.social.instagramHandle}
        </a>
      </PageHeader>
      <section className={styles.section} aria-label="Photos of past orders">
        <div className="container">
          <Suspense fallback={<GalleryFallback />}>
            <GalleryGrid items={gallery} />
          </Suspense>
        </div>
      </section>
      <FinalCTA />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
