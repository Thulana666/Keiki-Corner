import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ParallaxPhoto from '@/components/motion/ParallaxPhoto';
import MaskText from '@/components/motion/MaskText';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { whatsappLink } from '@/lib/whatsapp';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
  const askText = [
    'Hello Keiki Corner!',
    `I'd like to ask about: `,
  ].join('\n');

  return (
    <section className="section" aria-labelledby="why-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <figure className={styles.figure}>
            <div className={`${styles.frame} img-reveal`}>
              <ParallaxPhoto id="icing-layers" sizes="(min-width: 900px) 40vw, 90vw" position="62% 50%" />
            </div>
            <figcaption className={styles.caption}>
              Every cake is filled, covered and decorated for its own order.{' '}
              <Link href="/our-story">How a cake comes together</Link>
            </figcaption>
          </figure>
        </div>

        <div>
          <p className="kicker reveal">Why Keiki Corner</p>
          <MaskText
            as="h2"
            id="why-title"
            className={`h2 ${styles.title}`}
            text="A home bakery, made-to-order cakes and thirty years of practice"
          />

          <ol role="list" className={styles.reasons}>
            {copy.reasons.map((r, i) => (
              <li key={r.title} className={`${styles.reason} reveal`} style={{ '--reveal-delay': `${i * 80}ms` }}>
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className={styles.reasonTitle}>{r.title}</h3>
                  <p className={styles.reasonText}>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={`${styles.also} reveal`}>
            <h3 className={styles.alsoTitle}>Also made to order</h3>
            <p className={styles.alsoList}>{business.alsoMadeToOrder.join(' · ')}</p>
            <a href={whatsappLink(askText)} className="link" target="_blank" rel="noopener noreferrer">
              Ask about these on WhatsApp
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
