import testimonials from '@/data/testimonials';
import styles from './Testimonials.module.css';

/**
 * Customer words. Renders nothing until real testimonials are added to
 * src/data/testimonials.js, so no review is ever invented.
 */
export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title" className="h2 reveal">
          Kind words from our customers
        </h2>
        <ul role="list" className={styles.list}>
          {testimonials.map((t) => (
            <li key={`${t.name}-${t.quote.slice(0, 20)}`} className={`${styles.item} reveal`}>
              <blockquote>
                <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
                <footer className={styles.who}>
                  {t.name}
                  {t.occasion && <span> &middot; {t.occasion}</span>}
                  {t.source && <span className={styles.source}>{t.source}</span>}
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
