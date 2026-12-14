'use client';

import { useEffect, useState } from 'react';
import styles from './MobileOrderBar.module.css';

/**
 * Phone-only bar on product pages that jumps to the order form.
 * It hides while the form itself is on screen.
 */
export default function MobileOrderBar({ name, price, targetId = 'order' }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return undefined;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      rootMargin: '0px 0px -20% 0px',
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div className={styles.bar} data-order-bar data-hidden={hidden} aria-hidden={hidden || undefined}>
      <div className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.price}>{price}</span>
      </div>
      <a href={`#${targetId}`} className={`btn btn-small ${styles.btn}`} tabIndex={hidden ? -1 : undefined}>
        Order now
      </a>
    </div>
  );
}
