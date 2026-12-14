import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import MaskText from '@/components/motion/MaskText';
import styles from './PageHeader.module.css';

/**
 * Header for inner pages: breadcrumbs, a serif title and a short lead,
 * with an optional aside (a photo, facts or a button) on wide screens.
 */
export default function PageHeader({ kicker, title, lead, breadcrumbs, children, id = 'page-title' }) {
  return (
    <header className={styles.header} aria-labelledby={id}>
      <div className="container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={styles.grid} data-has-aside={Boolean(children)}>
          <div className={styles.copy}>
            {kicker && <p className={`kicker ${styles.kicker}`}>{kicker}</p>}
            {typeof title === 'string' ? (
              <MaskText as="h1" id={id} className={`h1 ${styles.title}`} text={title} />
            ) : (
              <h1 id={id} className={`h1 ${styles.title}`}>
                {title}
              </h1>
            )}
            {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
          </div>
          {children && <div className={styles.aside}>{children}</div>}
        </div>
      </div>
    </header>
  );
}
