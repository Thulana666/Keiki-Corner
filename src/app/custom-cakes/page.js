import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import CustomOrderForm from '@/components/OrderForm/CustomOrderForm';
import Photo from '@/components/Photo/Photo';
import AlsoMadeToOrder from '@/components/AlsoMadeToOrder/AlsoMadeToOrder';
import JsonLd from '@/components/JsonLd/JsonLd';
import { WhatsAppIcon, InstagramIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import styles from './custom.module.css';

export const metadata = pageMetadata({
  title: 'Custom Cakes',
  description:
    'Plan a custom birthday or celebration cake with Keiki Corner, Kelaniya: your theme, colours, name and number, with handmade fondant toppers. Send your request on WhatsApp.',
  path: '/custom-cakes',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Custom cakes', path: '/custom-cakes' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: copy.custom.faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function CustomCakesPage() {
  const { examples, faqs } = copy.custom;

  return (
    <>
      <PageHeader
        kicker="Custom cakes"
        title="Bring the idea. We’ll bake it."
        lead="A theme, a colour, a name and a number, or a photo of a cake you love. Every Keiki Corner cake is made to order, so each one can be made your way."
        breadcrumbs={crumbs}
      >
        <div className={styles.headerAside}>
          <a href="#request" className="btn">
            Start your request
            <ArrowDown aria-hidden="true" />
          </a>
          <p className={styles.headerNote}>A short form that opens WhatsApp with your details already written.</p>
        </div>
      </PageHeader>

      <section className="section" aria-labelledby="examples-title">
        <div className="container">
          <div className={styles.examplesGrid}>
            <figure className={styles.examplesFigure}>
              <div className={styles.examplesArt} aria-hidden="true">
                <Photo id="pink-frosting" sizes="(min-width: 900px) 416px, 90vw" />
              </div>
              <figcaption className={styles.photoNote}>
                Photo from Unsplash, not one of our cakes. <Link href="/gallery">See our cakes in the gallery</Link>
              </figcaption>
            </figure>
            <div>
              <h2 id="examples-title" className="h2">
                What customers have had made their way
              </h2>
              <p className={styles.examplesLead}>All of these are past orders. Their photos are in our gallery.</p>
              <ol role="list" className={styles.examples}>
                {examples.map((ex, i) => (
                  <li key={ex.title} className={`${styles.example} reveal`} style={{ '--reveal-delay': `${i * 70}ms` }}>
                    <span className={styles.exampleNo} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className={styles.exampleTitle}>{ex.title}</h3>
                      <p className={styles.exampleText}>{ex.text}</p>
                      <Link href={ex.gallery ? `/gallery?type=${ex.gallery}` : `/shop/${ex.shop}`} className="link">
                        {ex.gallery ? 'See photos in the gallery' : 'See it in the shop'}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section id="request" className={`section section-alt ${styles.request}`} aria-labelledby="request-title">
        <div className={`container ${styles.requestGrid}`}>
          <div className={styles.requestIntro}>
            <h2 id="request-title" className="h2">
              Plan your cake
            </h2>
            <ol role="list" className={styles.steps}>
              {copy.orderSteps.map((s, i) => (
                <li key={s.title}>
                  <span className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className={styles.stepTitle}>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.alt}>
              <p className="label">Rather just talk?</p>
              <a href={whatsappLink(generalEnquiry)} className="link" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} /> Chat on WhatsApp
              </a>
              {business.contact.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="link">
                  Call {p.display}
                </a>
              ))}
              <a href={business.social.instagram} className="link" target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={16} /> DM {business.social.instagramHandle}
              </a>
            </div>
          </div>
          <div className={styles.formCard}>
            <CustomOrderForm />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className={`container ${styles.faqGrid}`}>
          <div>
            <h2 id="faq-title" className="h2">
              Good to know
            </h2>
            <p className={styles.faqLead}>
              Anything else? <Link href="/contact">Get in touch</Link>.
            </p>
          </div>
          <div className={styles.faqs}>
            {faqs.map((f) => (
              <details key={f.q} className={styles.faq}>
                <summary className={styles.faqQ}>{f.q}</summary>
                <p className={styles.faqA}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className={`container ${styles.also}`}>
          <AlsoMadeToOrder />
        </div>
        <div className={`container ${styles.shopLink}`}>
          <Link href="/shop" className="link">
            Or start from a cake in the shop
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
