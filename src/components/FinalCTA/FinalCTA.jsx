import { Phone } from 'lucide-react';
import ParallaxPhoto from '@/components/motion/ParallaxPhoto';
import Magnetic from '@/components/motion/Magnetic';
import MaskText from '@/components/motion/MaskText';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { whatsappLink, generalEnquiry } from '@/lib/whatsapp';
import styles from './FinalCTA.module.css';

export default function FinalCTA() {
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <MaskText as="h2" id="cta-title" className={`h2 ${styles.title}`} text="Planning a celebration? Let’s talk cake." />

          <ol role="list" className={styles.steps}>
            {copy.orderSteps.map((s, i) => (
              <li key={s.title} className="reveal" style={{ '--reveal-delay': `${i * 90}ms` }}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepText}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={`${styles.actions} reveal`}>
            <Magnetic>
              <a href={whatsappLink(generalEnquiry)} className="btn" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Order on WhatsApp
              </a>
            </Magnetic>
            <div className={styles.phones}>
              <span className={styles.or}>or call</span>
              {business.contact.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className={styles.phone}>
                  <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
                  {p.display}
                </a>
              ))}
            </div>
          </div>
          <p className={styles.notice}>
            Pickup from {business.location.streetAddress}, {business.location.area}
            {business.hours ? ` · Open ${business.hours.label}` : ''}
          </p>
          {business.ordering.noticeDays && (
            <p className={styles.notice}>
              Please order at least {business.ordering.noticeDays} days before your date.
            </p>
          )}
        </div>

        <div className={`${styles.visual} img-reveal`} aria-hidden="true">
          <ParallaxPhoto id="confetti" sizes="(min-width: 1000px) 480px, 90vw" position="45% 50%" />
        </div>
      </div>
    </section>
  );
}
