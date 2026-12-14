'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import business from '@/data/business';
import styles from './AnnouncementBar.module.css';

/** Slim bar above the navigation. Messages are edited in src/data/business.js. */
export default function AnnouncementBar() {
  const messages = business.announcements;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (messages.length < 2 || paused) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % messages.length), 5200);
    return () => clearInterval(id);
  }, [messages.length, paused]);

  if (!messages.length) return null;

  return (
    <div
      className={styles.bar}
      role="region"
      aria-label="Announcements"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.track} aria-live="off">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            className={styles.message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
