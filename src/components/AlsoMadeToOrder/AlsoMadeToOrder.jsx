import { ArrowRight } from 'lucide-react';
import business from '@/data/business';
import { whatsappLink } from '@/lib/whatsapp';
import styles from './AlsoMadeToOrder.module.css';

const enquiry = [
  'Hello Keiki Corner!',
  "I'd like to ask about something that isn't in the shop:",
  '',
  'Thank you!',
].join('\n');

/**
 * Other things the business makes to order, from its Instagram bio, that
 * do not have their own shop page.
 */
export default function AlsoMadeToOrder({ title = 'Also made to order' }) {
  return (
    <section className={styles.block} aria-labelledby="also-title">
      <div className={styles.head}>
        <h2 id="also-title" className={styles.title}>
          {title}
        </h2>
        <p className={styles.note}>We make these to order too, and any other kind of cake you have in mind. Ask on WhatsApp for designs and prices.</p>
      </div>
      <ul role="list" className={styles.list}>
        {business.alsoMadeToOrder.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a href={whatsappLink(enquiry)} className="link" target="_blank" rel="noopener noreferrer">
        Ask about these on WhatsApp
        <ArrowRight aria-hidden="true" />
      </a>
    </section>
  );
}
