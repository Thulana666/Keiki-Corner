import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Photo from '@/components/Photo/Photo';
import ParallaxPhoto from '@/components/motion/ParallaxPhoto';
import MaskText from '@/components/motion/MaskText';
import business from '@/data/business';
import copy from '@/data/site-copy';
import styles from './BrandIntro.module.css';

export default function BrandIntro() {
  return (
    <section className={`section ${styles.intro}`} aria-labelledby="intro-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <span className={styles.year} aria-hidden="true">
            {business.established}
          </span>
          <div className={`${styles.tall} img-reveal`} aria-hidden="true">
            <ParallaxPhoto id="mixing-bowl" sizes="(min-width: 900px) 360px, 70vw" position="50% 60%" amount={12} />
          </div>
          <div className={`${styles.small} reveal`} style={{ '--reveal-delay': '160ms' }} aria-hidden="true">
            <Photo id="piping-bags" sizes="240px" position="40% 60%" />
          </div>
        </div>

        <div className={styles.copy}>
          <p className="kicker reveal">Our story, briefly</p>
          <MaskText as="h2" id="intro-title" className={`h2 ${styles.title}`} text={copy.intro.title} />
          <p className={`${styles.body} reveal`}>
            Keiki Corner is a home bakery in {business.location.area}, with cakes made by {business.baker}. Every
            order is baked for one occasion: first birthdays, sweet seventeens, twenty-firsts and fiftieth anniversaries,
            each decorated to the theme the family asks for.
          </p>
          <blockquote className={`${styles.quote} reveal`}>
            <p>&ldquo;{copy.intro.quote}&rdquo;</p>
            <footer>From the Keiki Corner Facebook page</footer>
          </blockquote>
          <Link href="/our-story" className="link reveal">
            Read our story
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
