import business from '@/data/business';
import styles from './SinceStamp.module.css';

/**
 * A round baker's stamp: the tagline set around the edge, the founding year in
 * the middle. Drawn as SVG so it stays crisp at any size.
 */
export default function SinceStamp({ tone = 'light' }) {
  const ring = `${business.tagline} • ${business.location.area} • `;
  return (
    <svg viewBox="0 0 200 200" className={styles.stamp} data-tone={tone} role="img" aria-label={`Since ${business.established}`}>
      <defs>
        <path id="stamp-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="97" className={styles.disc} />
      <circle cx="100" cy="100" r="56" className={styles.inner} />
      <text className={styles.ring}>
        <textPath href="#stamp-ring" textLength="462" lengthAdjust="spacing">
          {ring.toUpperCase()}
        </textPath>
      </text>
      <text x="100" y="88" textAnchor="middle" className={styles.since}>
        since
      </text>
      <text x="100" y="124" textAnchor="middle" className={styles.year}>
        {business.established}
      </text>
    </svg>
  );
}
