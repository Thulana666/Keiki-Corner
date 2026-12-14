import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import business from '@/data/business';
import copy from '@/data/site-copy';
import { photo } from '@/data/photos';
import styles from './BrandIntro.module.css';

export default function BrandIntro() {
  const tall = photo('teddy-fondant-3');
  const small = photo('sugar-pearl-birthday-1');

  return (
    <section className={`section ${styles.intro}`} aria-labelledby="intro-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual}>
          <span className={styles.year} aria-hidden="true">
            {business.established}
          </span>
          <figure className={`${styles.tall} reveal`}>
            <Image src={tall.src} alt={tall.alt} fill sizes="(min-width: 900px) 30vw, 70vw" className={styles.img} />
          </figure>
          <figure className={`${styles.small} reveal`} style={{ '--reveal-delay': '160ms' }}>
            <Image src={small.src} alt={small.alt} fill sizes="(min-width: 900px) 16vw, 40vw" className={styles.img} />
          </figure>
        </div>

        <div className={styles.copy}>
          <p className="kicker reveal">Our story, briefly</p>
          <h2 id="intro-title" className={`h2 ${styles.title} reveal`}>
            {copy.intro.title}
          </h2>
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
