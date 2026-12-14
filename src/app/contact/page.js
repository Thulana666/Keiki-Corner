import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import EnquiryForm from '@/components/OrderForm/EnquiryForm';
import JsonLd from '@/components/JsonLd/JsonLd';
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import styles from './contact.module.css';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Order or ask about a cake from Keiki Corner, No. 37 Weerasinghe Mawatha, Waragoda, Kelaniya. WhatsApp or call 072 484 0509, call 070 153 9807. Open 9.00 a.m. – 6.00 p.m.',
  path: '/contact',
});

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
];

export default function ContactPage() {
  const { contact, social, location, hours } = business;

  const methods = [
    {
      icon: <WhatsAppIcon size={22} />,
      label: 'WhatsApp',
      value: contact.whatsappDisplay,
      note: 'The quickest way to order',
      href: whatsappLink(generalEnquiry),
      external: true,
    },
    ...contact.phones.map((p) => ({
      icon: <Phone aria-hidden="true" size={22} strokeWidth={1.6} />,
      label: 'Call',
      value: p.display,
      href: `tel:${p.tel}`,
    })),
    contact.email && {
      icon: <Mail aria-hidden="true" size={22} strokeWidth={1.6} />,
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: <InstagramIcon size={22} />,
      label: 'Instagram',
      value: social.instagramHandle,
      note: 'Send us a DM',
      href: social.instagram,
      external: true,
    },
    {
      icon: <FacebookIcon size={22} />,
      label: 'Facebook',
      value: 'keikicornerbydulhari',
      href: social.facebook,
      external: true,
    },
  ].filter(Boolean);

  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Talk to us about your cake."
        lead="The quickest way to order or ask a question is WhatsApp. You can also call, email or send us a message on Instagram."
        breadcrumbs={crumbs}
      />

      <section className="section" aria-label="Ways to reach us">
        <div className={`container ${styles.grid}`}>
          <div className={styles.left}>
            <ul role="list" className={styles.methods}>
              {methods.map((m) => (
                <li key={`${m.label}-${m.value}`}>
                  <a
                    href={m.href}
                    className={styles.method}
                    {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className={styles.methodIcon}>{m.icon}</span>
                    <span className={styles.methodText}>
                      <span className={styles.methodLabel}>
                        {m.label}
                        {m.note && <span className={styles.methodNote}> · {m.note}</span>}
                      </span>
                      <span className={styles.methodValue}>{m.value}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className={styles.methodArrow} />
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.where}>
              <h2 className={styles.whereTitle}>
                <MapPin aria-hidden="true" size={20} strokeWidth={1.6} />
                Pick up from our home bakery
              </h2>
              <address className={styles.address}>
                {business.name}
                <br />
                {location.streetAddress},
                <br />
                {location.area} {location.postalCode}, {location.country}
              </address>
              {hours && (
                <p className={styles.hoursLine}>
                  <Clock aria-hidden="true" size={18} strokeWidth={1.6} />
                  Open {hours.days ? `${hours.days}, ` : ''}
                  {hours.label}
                </p>
              )}
              <p>
                Most orders are picked up from here. Delivery to some nearby places can be arranged on request: send
                your address and date on WhatsApp and we’ll let you know.
              </p>
              <p>
                Areas listed on our Facebook page: <strong>{business.areasServed.join(', ')}</strong>.
              </p>
              {location.mapUrl && (
                <a href={location.mapUrl} className="link" target="_blank" rel="noopener noreferrer">
                  Open in Google Maps
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>

            {location.mapEmbedUrl && (
              <div className={styles.map}>
                <iframe
                  src={location.mapEmbedUrl}
                  title={`Map showing ${business.name}, ${location.streetAddress}, ${location.area}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Send a message</h2>
            <p className={styles.formLead}>Write your question here and we’ll open it in WhatsApp for you to send.</p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </>
  );
}
