'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Adds `is-visible` to elements with the `reveal`, `mask-reveal` (headings
 * built by MaskText) or `img-reveal` (photo frames) class as they scroll
 * into view. One observer for the whole page keeps the JavaScript cost tiny.
 * Set a stagger with style={{ '--reveal-delay': '120ms' }}.
 */
const SELECTOR = ['.reveal', '.mask-reveal', '.img-reveal'].map((s) => `${s}:not(.is-visible)`).join(',');
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    const observeAll = () =>
      document.querySelectorAll(SELECTOR).forEach((el) => observer.observe(el));
    observeAll();

    // Pick up elements rendered later (e.g. after filtering).
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [pathname]);

  return null;
}
