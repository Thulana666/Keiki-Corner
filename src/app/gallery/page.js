import PageHeader from '@/components/PageHeader/PageHeader';
import GalleryGrid from '@/components/GalleryGrid/GalleryGrid';
import FinalCTA from '@/components/FinalCTA/FinalCTA';
import JsonLd from '@/components/JsonLd/JsonLd';
import gallery from '@/data/gallery';
import business from '@/data/business';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import { InstagramIcon } from '@/components/icons/BrandIcons';
import styles from './gallery.module.css';

export const metadata = pageMetadata({
  title: 'Gallery',
  description:
    'Photos of cakes, cupcakes and brownie boxes made by Keiki Corner in Kelaniya, from our Instagram and Facebook posts.',
  path: '/gallery',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Gallery', path: '/gallery' },
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="From our Instagram and Facebook"
        title="Gallery"
        lead="Every photo here is a cake, cupcake set or treat box we have made for a customer. Tap a photo to see it larger."
        breadcrumbs={crumbs}
      >
        <a href={business.social.instagram} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
          <InstagramIcon size={18} />
          More on {business.social.instagramHandle}
        </a>
      </PageHeader>
      <section className={styles.section} aria-label="Photos">
        <div className="container">
          <GalleryGrid items={gallery} filterable />
        </div>
      </section>
      <FinalCTA />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
