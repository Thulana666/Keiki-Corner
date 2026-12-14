import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard/ProductCard';
import PageHeader from '@/components/PageHeader/PageHeader';
import AlsoMadeToOrder from '@/components/AlsoMadeToOrder/AlsoMadeToOrder';
import JsonLd from '@/components/JsonLd/JsonLd';
import InSeason from '@/components/Seasonal/InSeason';
import { productsInGroup, yearRoundProducts } from '@/data/products';
import categories from '@/data/categories';
import { pageMetadata, breadcrumbJsonLd, absoluteUrl } from '@/lib/seo';
import styles from './shop.module.css';

export const metadata = pageMetadata({
  title: 'Shop Cakes',
  description:
    'Chocolate, butter and ribbon cakes, wedding cakes and wedding cake structures, bento cakes, cupcakes and brownies, all made to order by Keiki Corner in Kelaniya. Order on WhatsApp.',
  path: '/shop',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Shop cakes', path: '/shop' },
];

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: yearRoundProducts.map((p, i) => ({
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
        lead="Pick a cake type to see what goes into it and send your order on WhatsApp. The size, flavour and design are made your way, and we confirm the price with you."
        breadcrumbs={crumbs}
      >
        <Link href="/gallery" className="link">
          See photos of past orders
          <ArrowRight aria-hidden="true" />
        </Link>
      </PageHeader>

      <div className={styles.section}>
        <div className="container">
          {categories.map((group) => {
            const items = productsInGroup(group.id);
            if (!items.length) return null;
            return (
              <section key={group.id} id={group.id} className={styles.group} aria-labelledby={`group-${group.id}`}>
                <header className={styles.groupHead}>
                  <h2 id={`group-${group.id}`} className={styles.groupTitle}>
                    {group.name}
                  </h2>
                  <p className={styles.groupBlurb}>{group.blurb}</p>
                </header>
                <ul role="list" className={styles.grid}>
                  {items.map((product) => {
                    const card = (
                      <li key={product.slug}>
                        <ProductCard product={product} headingLevel={3} />
                      </li>
                    );
                    // A seasonal cake is listed only while its season runs
                    return product.season ? (
                      <InSeason key={product.slug} season={product.season}>
                        {card}
                      </InSeason>
                    ) : (
                      card
                    );
                  })}
                </ul>
              </section>
            );
          })}
          <div className={styles.also}>
            <AlsoMadeToOrder />
          </div>
        </div>
      </div>
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
