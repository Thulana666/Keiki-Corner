import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import ProductGallery from '@/components/ProductGallery/ProductGallery';
import OrderForm from '@/components/OrderForm/OrderForm';
import ProductCard from '@/components/ProductCard/ProductCard';
import MobileOrderBar from '@/components/MobileOrderBar/MobileOrderBar';
import JsonLd from '@/components/JsonLd/JsonLd';
import { InstagramIcon } from '@/components/icons/BrandIcons';
import products, { getProduct, relatedProducts } from '@/data/products';
import { getCategory } from '@/data/categories';
import { formatPrice, availabilityLabel, formatMonth } from '@/lib/format';
import { pageMetadata, productJsonLd, breadcrumbJsonLd } from '@/lib/seo';
import styles from './product.module.css';

// Only the products in src/data/products.js have pages; anything else is a 404.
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
    image: product.images[0],
  });
}

const ORDER_HEADING = {
  cake: 'Order this cake',
  cupcakes: 'Order these cupcakes',
  'treat-box': 'Order this treat box',
};

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = relatedProducts(product, 3);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Shop cakes', path: '/shop' },
    ...(category ? [{ name: category.name, path: `/shop?category=${category.id}` }] : []),
    { name: product.name, path: `/shop/${product.slug}` },
  ];
  const sourceIsInstagram = product.source.includes('instagram.com');

  return (
    <>
      <div className="container">
        <div className={styles.crumbs}>
          <Breadcrumbs items={crumbs} />
        </div>

        <div className={styles.layout}>
          <div className={styles.media}>
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className={styles.info}>
            <p className={styles.meta}>
              {category && <Link href={`/shop?category=${category.id}`}>{category.name}</Link>}
              <span className={styles.availability}>{availabilityLabel(product.availability)}</span>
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

            <p className={styles.source}>
              <a href={product.source} target="_blank" rel="noopener noreferrer">
                {sourceIsInstagram && <InstagramIcon size={16} />}
                {`Posted on our ${sourceIsInstagram ? 'Instagram' : 'Facebook'} as “${product.captionTitle}”, ${formatMonth(product.postedOn)}`}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </p>

            <section id="order" className={styles.order} aria-labelledby="order-title">
              <h2 id="order-title" className={styles.orderTitle}>
                {ORDER_HEADING[product.kind] ?? ORDER_HEADING.cake}
              </h2>
              <p className={styles.orderLead}>
                Fill in what you know. We’ll reply on WhatsApp with availability and price.
              </p>
              <OrderForm product={product} />
            </section>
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
                  <ProductCard product={p} sizes="(min-width: 1000px) 30vw, (min-width: 600px) 45vw, 92vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className={styles.barSpacer} aria-hidden="true" />
      <MobileOrderBar name={product.name} price={formatPrice(product.price)} />

      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
