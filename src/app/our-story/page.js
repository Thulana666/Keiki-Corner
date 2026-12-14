import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import SinceStamp from '@/components/SinceStamp/SinceStamp';
import Photo from '@/components/Photo/Photo';
import ParallaxPhoto from '@/components/motion/ParallaxPhoto';
import MaskText from '@/components/motion/MaskText';
import CakeBook from '@/components/CakeBook/CakeBook';
import AlsoMadeToOrder from '@/components/AlsoMadeToOrder/AlsoMadeToOrder';
import FinalCTA from '@/components/FinalCTA/FinalCTA';
import JsonLd from '@/components/JsonLd/JsonLd';
import business from '@/data/business';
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
            <dd>Waragoda, {business.location.area}</dd>
          </div>
          <div>
            <dt>Open</dt>
            <dd>{business.hours?.label ?? 'Ask on WhatsApp'}</dd>
          </div>
        </dl>
      </PageHeader>

      <section className={`section ${styles.words}`} aria-labelledby="words-title">
        <div className={`container ${styles.wordsGrid}`}>
          <figure className={styles.portrait}>
            <div className={`${styles.portraitFrame} img-reveal`} aria-hidden="true">
              <ParallaxPhoto id="batter-bowl" sizes="(min-width: 900px) 480px, 90vw" position="50% 40%" amount={12} />
            </div>
            <div className={styles.stamp}>
              <SinceStamp tone="cream" />
            </div>
          </figure>
          <div className={styles.wordsCopy}>
            <MaskText as="h2" id="words-title" className="h2" text="In our own words" />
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
            <MaskText as="h2" id="process-title" className="h2" text="How a Keiki Corner cake comes together" />
          </div>
          <ol role="list" className={styles.steps}>
            {process.map((step, i) => (
              <li key={step.title} className={`${styles.step} reveal`} style={{ '--reveal-delay': `${i * 110}ms` }}>
                <div className={`${styles.stepFrame} img-reveal`} style={{ '--reveal-delay': `${i * 110}ms` }} aria-hidden="true">
                  <Photo id={step.photo} sizes="(min-width: 700px) 30vw, 90vw" />
                </div>
                <p className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`section ${styles.make}`} aria-labelledby="make-title">
        <div className="container">
          <div className={styles.makeHead}>
            <div>
              <MaskText as="h2" id="make-title" className="h2" text="Our cake book" />
              <p className={styles.makeLead}>
                Every cake we make, leaf by leaf. Drag or tap a page to turn it, or use the arrows.
              </p>
            </div>
            <Link href="/shop" className="link">
              See every cake in the shop
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <CakeBook />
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
