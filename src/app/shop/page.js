import { Suspense } from 'react';
import ProductCard from '@/components/ProductCard/ProductCard';
import PageHeader from '@/components/PageHeader/PageHeader';
import ShopBrowser from '@/components/ShopBrowser/ShopBrowser';
import AlsoMadeToOrder from '@/components/AlsoMadeToOrder/AlsoMadeToOrder';
import JsonLd from '@/components/JsonLd/JsonLd';
import products from '@/data/products';
import { pageMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo';
import styles from './shop.module.css';

export const metadata = pageMetadata({
  title: 'Shop Cakes',
  description:
    'Birthday, anniversary, fondant and chocolate cakes, rose cupcakes and brownie treat boxes, all made to order by Keiki Corner in Kelaniya. Order on WhatsApp.',
  path: '/shop',
});

/** Shown in the first HTML (and to search engines) before the filters load. */
function ShopFallback() {
  return (
    <ul role="list" className={styles.fallback}>
      {products.map((product, i) => (
        <li key={product.slug}>
          <ProductCard product={product} headingLevel={2} eager={i < 3} />
        </li>
      ))}
    </ul>
  );
}

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: absoluteUrl(`/shop/${p.slug}`),
    name: p.name,
  })),
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        kicker="Every cake made to order"
        title="Shop cakes"
        lead="Cakes, cupcakes and treat boxes we have made for real celebrations. Order a design as it is, or choose your own size, flavour, colours, name and number. We confirm the price on WhatsApp."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Shop cakes', path: '/shop' },
        ]}
      />
      <section className={styles.section} aria-label="Cakes">
        <div className="container">
          <Suspense fallback={<ShopFallback />}>
            <ShopBrowser products={products} />
          </Suspense>
          <div className={styles.also}>
            <AlsoMadeToOrder />
          </div>
        </div>
      </section>
      <JsonLd data={itemListJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Shop cakes', path: '/shop' },
        ])}
      />
    </>
  );
}
