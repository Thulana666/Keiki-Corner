'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './WhatsAppButton.module.css';

/**
 * Floating WhatsApp button. It appears after the first screen and steps aside
 * on product pages, where the order form has its own WhatsApp button.
 */
export default function WhatsAppButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const onProductPage = /^\/shop\/.+/.test(pathname);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(generalEnquiry)}
      className={`liquid-glass glass-lens ${styles.fab}`}
      data-visible={visible}
      data-raised={onProductPage}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp (${business.contact.whatsappDisplay})`}
    >
      <span className={styles.icon}>
        <WhatsAppIcon size={24} />
      </span>
      <span className={styles.text}>Order on WhatsApp</span>
    </a>
  );
}
