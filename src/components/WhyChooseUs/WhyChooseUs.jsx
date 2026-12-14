import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { photo } from '@/data/photos';
import { whatsappLink } from '@/lib/whatsapp';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
  const img = photo('rainbow-fondant-2');
  const askText = [
    'Hello Keiki Corner!',
    `I'd like to ask about: `,
  ].join('\n');

  return (
    <section className="section" aria-labelledby="why-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <figure className={`${styles.figure} reveal`}>
            <div className={styles.frame}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1000px) 34vw, 92vw" className={styles.img} />
            </div>
            <figcaption className={styles.caption}>A handmade fondant figure, shaped for a second birthday.</figcaption>
          </figure>
        </div>

        <div>
          <p className="kicker reveal">Why Keiki Corner</p>
          <h2 id="why-title" className={`h2 ${styles.title} reveal`}>
            A home bakery, made-to-order cakes and thirty years of practice
          </h2>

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
