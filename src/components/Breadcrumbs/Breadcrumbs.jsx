import Link from 'next/link';
import styles from './Breadcrumbs.module.css';

/** items: [{ name, path }], last item is the current page. */
export default function Breadcrumbs({ items, tone = 'dark' }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.nav} data-tone={tone}>
      <ol role="list" className={styles.list}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className={styles.item}>
              {last ? (
                <span aria-current="page" className={styles.current}>
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className={styles.link}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
