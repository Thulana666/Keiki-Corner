import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import SinceStamp from '@/components/SinceStamp/SinceStamp';
import AlsoMadeToOrder from '@/components/AlsoMadeToOrder/AlsoMadeToOrder';
import FinalCTA from '@/components/FinalCTA/FinalCTA';
import JsonLd from '@/components/JsonLd/JsonLd';
import business from '@/data/business';
import categories from '@/data/categories';
import { productsInCategory } from '@/data/products';
import { photo } from '@/data/photos';
import copy from '@/data/site-copy';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import styles from './story.module.css';

export const metadata = pageMetadata({
  title: 'Our Story',
  description:
    'Keiki Corner is a home bakery in Kelaniya, Sri Lanka, baking since 1996. Cakes by Dulhari Weerasinghe, made to order for birthdays, anniversaries and celebrations.',
  path: '/our-story',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Our story', path: '/our-story' },
];

export default function OurStoryPage() {
  const portrait = photo('teddy-fondant-2');
  const { founder, process } = copy.story;

  return (
    <>
      <PageHeader
        kicker="Our story"
        title="Cake delights with taste of heaven, since 1996."
        lead={`Keiki Corner is a home bakery in ${business.location.area}, ${business.location.country}. Its cakes are made by ${business.baker}, to order, for birthdays, anniversaries and other celebrations.`}
        breadcrumbs={crumbs}
      >
        <dl className={styles.facts}>
          <div>
            <dt>Baking since</dt>
            <dd>{business.established}</dd>
          </div>
          <div>
            <dt>Cakes by</dt>
            <dd>{business.baker}</dd>
          </div>
          <div>
            <dt>Home bakery in</dt>
            <dd>
              {business.location.area}, {business.location.country}
            </dd>
          </div>
          <div>
            <dt>Orders by</dt>
            <dd>WhatsApp, phone or Instagram</dd>
          </div>
        </dl>
      </PageHeader>

      <section className={`section ${styles.words}`} aria-labelledby="words-title">
        <div className={`container ${styles.wordsGrid}`}>
          <figure className={`${styles.portrait} reveal`}>
            <div className={styles.portraitFrame}>
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="(min-width: 900px) 40vw, 92vw"
                placeholder="blur"
                blurDataURL={portrait.blurDataURL}
                className={styles.cover}
              />
            </div>
            <div className={styles.stamp}>
              <SinceStamp tone="cream" />
            </div>
          </figure>
          <div className={styles.wordsCopy}>
            <h2 id="words-title" className={`h2 reveal`}>
              In our own words
            </h2>
            <blockquote className={`${styles.quote} reveal`}>
              <p>“{copy.intro.quote}”</p>
              <footer>From the Keiki Corner Facebook page</footer>
            </blockquote>
            <p className={`${styles.body} reveal`}>
              <em>{business.tagline}</em> is the line on every one of our Instagram posts. Orders come in by WhatsApp, a phone
              call or an Instagram message, and every cake is made to order for one celebration.
            </p>
          </div>
        </div>
      </section>

      {founder?.length > 0 && (
        <section className="section section-alt" aria-labelledby="founder-title">
          <div className="container-narrow">
            <h2 id="founder-title" className="h2">
              In {business.baker.split(' ')[0]}’s words
            </h2>
            <div className={styles.founder}>
              {founder.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section section-alt ${styles.process}`} aria-labelledby="process-title">
        <div className="container">
          <div className={styles.processHead}>
            <p className="kicker">From our Instagram captions</p>
            <h2 id="process-title" className="h2">
              How a Keiki Corner cake comes together
            </h2>
          </div>
          <ol role="list" className={styles.steps}>
            {process.map((step, i) => {
              const img = photo(step.photo);
              return (
                <li key={step.title} className={`${styles.step} reveal`} style={{ '--reveal-delay': `${i * 110}ms` }}>
                  <div className={styles.stepFrame}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 900px) 30vw, 92vw"
                      placeholder="blur"
                      blurDataURL={img.blurDataURL}
                      className={styles.cover}
                    />
                  </div>
                  <p className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</p>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="make-title">
        <div className="container">
          <div className={styles.makeHead}>
            <h2 id="make-title" className="h2">
              What we make
            </h2>
            <Link href="/shop" className="link">
              See every cake in the shop
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <ul role="list" className={styles.cats}>
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/shop?category=${c.id}`} className={styles.cat}>
                  <span className={styles.catName}>{c.name}</span>
                  <span className={styles.catBlurb}>{c.blurb}</span>
                  <span className={styles.catCount}>
                    {productsInCategory(c.id).length} {productsInCategory(c.id).length === 1 ? 'design' : 'designs'}
                    <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.also}>
            <AlsoMadeToOrder />
          </div>
        </div>
      </section>

      <FinalCTA />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
