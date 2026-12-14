import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import CustomOrderForm from '@/components/OrderForm/CustomOrderForm';
import AlsoMadeToOrder from '@/components/AlsoMadeToOrder/AlsoMadeToOrder';
import JsonLd from '@/components/JsonLd/JsonLd';
import { WhatsAppIcon, InstagramIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import { photo } from '@/data/photos';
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
          <div className={styles.examplesHead}>
            <h2 id="examples-title" className="h2">
              What customers have had made their way
            </h2>
            <p className={styles.examplesLead}>All of these are Keiki Corner cakes from our Instagram.</p>
          </div>
          <ul role="list" className={styles.examples}>
            {examples.map((ex, i) => {
              const img = photo(ex.photo);
              return (
                <li key={ex.title} className={`${styles.example} reveal`} style={{ '--reveal-delay': `${(i % 3) * 90}ms` }}>
                  <Link href={`/shop/${ex.product}`} className={styles.exampleLink}>
                    <div className={`${styles.exampleFrame} zoom-frame`}>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={i === 0 ? '(min-width: 900px) 40vw, 92vw' : '(min-width: 900px) 28vw, (min-width: 600px) 45vw, 92vw'}
                        placeholder="blur"
                        blurDataURL={img.blurDataURL}
                        className={styles.cover}
                      />
                    </div>
                    <h3 className={styles.exampleTitle}>{ex.title}</h3>
                    <p className={styles.exampleText}>{ex.text}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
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
