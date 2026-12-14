import Link from 'next/link';
import { Clock, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '@/components/Logo/Logo';
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '@/components/icons/BrandIcons';
import NAV_LINKS from '@/data/navigation';
import business from '@/data/business';
import InSeason from '@/components/Seasonal/InSeason';
import products from '@/data/products';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const { contact, social, location } = business;

  return (
    <footer className={`${styles.footer} scallop-top`}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logoWrap} aria-label="Keiki Corner home">
            <Logo height={124} />
          </Link>
          <p className={styles.tagline}>{business.tagline}</p>
          <p className={styles.small}>
            A home bakery in {location.area}, {location.country}. Baking since {business.established}.
          </p>
        </div>

        <nav className={styles.col} aria-label="Footer">
          <h2 className={styles.heading}>Explore</h2>
          <ul role="list">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.heading}>Cakes</h2>
          <ul role="list">
            {products.map((p) => {
              const item = (
                <li key={p.slug}>
                  <Link href={`/shop/${p.slug}`}>{p.name}</Link>
                </li>
              );
              return p.season ? (
                <InSeason key={p.slug} season={p.season}>
                  {item}
                </InSeason>
              ) : (
                item
              );
            })}
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className={styles.heading}>Order &amp; contact</h2>
          <ul role="list" className={styles.contactList}>
            <li>
              <a href={whatsappLink(generalEnquiry)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={17} />
                WhatsApp {contact.whatsappDisplay}
              </a>
            </li>
            {contact.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`}>
                  <Phone size={17} strokeWidth={1.6} aria-hidden="true" />
                  {p.display}
                </a>
              </li>
            ))}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
                  {contact.email}
                </a>
              </li>
            )}
            <li>
              <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.place}>
                <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  {location.streetAddress}, {location.area}
                </span>
              </a>
            </li>
            {business.hours && (
              <li className={styles.place}>
                <Clock size={17} strokeWidth={1.6} aria-hidden="true" />
                Open {business.hours.days ? `${business.hours.days}, ` : ''}
                {business.hours.label}
              </li>
            )}
          </ul>
          <div className={styles.social}>
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Keiki Corner on Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Keiki Corner on Facebook">
              <FacebookIcon size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          &copy; {year} {business.name}. All rights reserved.
        </p>
        <p>
          Pickup from {location.area} · Delivery to nearby places on request
        </p>
        <p className={styles.photoNote}>
          Baking photos around the site are from <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>.
          Our own cakes are in the <Link href="/gallery">gallery</Link>.
        </p>
      </div>
    </footer>
  );
}
