import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import CakeArt from '@/components/CakeArt/CakeArt';
import OrderForm from '@/components/OrderForm/OrderForm';
import ProductCard from '@/components/ProductCard/ProductCard';
import MobileOrderBar from '@/components/MobileOrderBar/MobileOrderBar';
import JsonLd from '@/components/JsonLd/JsonLd';
import InSeason from '@/components/Seasonal/InSeason';
import products, { getProduct, nameInText, pluralInText, relatedProducts, withArticle } from '@/data/products';
import { getCategory } from '@/data/categories';
import { galleryCount } from '@/data/gallery';
import { formatPrice, availabilityLabel } from '@/lib/format';
import { pageMetadata, productJsonLd, breadcrumbJsonLd } from '@/lib/seo';
import { seasonById, seasonDates, seasonMonths } from '@/lib/season-dates';
import styles from './product.module.css';

// Only the cake types in src/data/products.js have pages; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name,
    description: `${product.shortDescription} Made to order by Keiki Corner, Kelaniya. Order on WhatsApp.`,
    path: `/shop/${product.slug}`,
  });
}

const ORDER_HEADING = {
  cake: 'Order this cake',
  cupcakes: 'Order cupcakes',
  pieces: 'Order wedding cake pieces',
  'treat-box': 'Order a brownie box',
};

/** Shown instead of the order form when a seasonal cake is out of season. */
function OffSeason({ product, season }) {
  return (
    <section id="order" className={styles.order} aria-labelledby="order-title">
      <h2 id="order-title" className={styles.orderTitle}>
        Back in {seasonMonths(season)}
      </h2>
      <p className={styles.offSeason}>
        Our {nameInText(product)} is in the shop each year from {seasonDates(season)}. Until then, choose from our other
        cakes or plan a custom cake with us.
      </p>
      <div className={styles.offSeasonLinks}>
        <Link href="/shop" className="btn">
          Shop all cakes
        </Link>
        <Link href="/custom-cakes" className="link">
          Plan a custom cake
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const group = getCategory(product.group);
  const season = product.season ? seasonById(product.season) : null;
  const related = relatedProducts(product, 3);
  const photos = galleryCount(product.slug);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Shop cakes', path: '/shop' },
    { name: product.name, path: `/shop/${product.slug}` },
  ];

  const orderSection = (
    <section id="order" className={styles.order} aria-labelledby="order-title">
      <h2 id="order-title" className={styles.orderTitle}>
        {ORDER_HEADING[product.kind] ?? ORDER_HEADING.cake}
      </h2>
      <p className={styles.orderLead}>
        Fill in what you know. We’ll reply on WhatsApp with availability and price.
      </p>
      <OrderForm product={product} />
    </section>
  );

  return (
    <>
      <div className="container">
        <div className={styles.crumbs}>
          <Breadcrumbs items={crumbs} />
        </div>

        <div className={styles.layout}>
          <div className={styles.media}>
            <figure className={styles.artFrame} data-tone={product.group}>
              <CakeArt type={product.art} title={`Drawing of ${withArticle(nameInText(product))}`} className={styles.art} />
              <figcaption className={styles.artNote}>A drawing, not a photo. Every cake is made to your design.</figcaption>
            </figure>
            {photos > 0 ? (
              <Link href={`/gallery?type=${product.slug}`} className={styles.pastOrders}>
                <span>
                  <span className={styles.pastLabel}>Past orders</span>
                  <span className={styles.pastText}>
                    See {photos} {photos === 1 ? 'photo' : 'photos'} of {nameInText(product)} we have made
                  </span>
                </span>
                <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <p className={styles.pastNone}>
                There are no photos of past {pluralInText(product)} on the site yet. Tell us your idea and we will
                plan it with you.
              </p>
            )}
          </div>

          <div className={styles.info}>
            <p className={styles.meta}>
              {group && <Link href={`/shop#${group.id}`}>{group.name}</Link>}
              <span className={styles.availability}>{availabilityLabel(product.availability)}</span>
              {season && <span className={styles.season}>{seasonDates(season)}</span>}
            </p>
            <h1 className={`h1 ${styles.title}`}>{product.name}</h1>

            <div className={styles.priceRow}>
              <p className={styles.price}>{formatPrice(product.price)}</p>
              {typeof product.price !== 'number' && (
                <p className={styles.priceNote}>The price depends on the size, flavour and design you choose. We confirm it on WhatsApp.</p>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            {product.details?.length > 0 && (
              <dl className={styles.details}>
                {product.details.map((d) => (
                  <div key={d.label} className={styles.detail}>
                    <dt>{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {product.customisable && (
              <p className={styles.custom}>
                Made to your order: ask for your own colours, name and number, or{' '}
                <Link href="/custom-cakes">plan a fully custom cake</Link>.
              </p>
            )}

            {season ? (
              <InSeason season={season.id} assume fallback={<OffSeason product={product} season={season} />}>
                {orderSection}
              </InSeason>
            ) : (
              orderSection
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className={`section ${styles.related}`} aria-labelledby="related-title">
          <div className="container">
            <div className={styles.relatedHead}>
              <h2 id="related-title" className="h2">
                More from Keiki Corner
              </h2>
              <Link href="/shop" className="link">
                Shop all cakes
              </Link>
            </div>
            <ul role="list" className={styles.relatedGrid}>
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className={styles.barSpacer} aria-hidden="true" />
      {season ? (
        <InSeason season={season.id} assume>
          <MobileOrderBar name={product.name} price={formatPrice(product.price)} />
        </InSeason>
      ) : (
        <MobileOrderBar name={product.name} price={formatPrice(product.price)} />
      )}

      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
