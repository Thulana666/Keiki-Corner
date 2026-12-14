'use client';

import Link from 'next/link';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './status-page.module.css';

export default function Error({ retry }) {
  return (
    <section className={`section ${styles.page}`}>
      <div className="container">
        <div className={styles.copy}>
          <p className="kicker">Something went wrong</p>
          <h1 className="h1">This page didn’t load properly.</h1>
          <p className="lead">Please try again. If you were placing an order, you can always message us on WhatsApp.</p>
          <div className={styles.actions}>
            <button type="button" className="btn" onClick={() => retry()}>
              Try again
            </button>
            <a href={whatsappLink(generalEnquiry)} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} />
              WhatsApp us
            </a>
            <Link href="/" className="link">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
