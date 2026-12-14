'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import business from '@/data/business';
import { greetingText, useSeason } from '@/lib/season';
import styles from './AnnouncementBar.module.css';

/** A seasonal greeting: parts in other languages are marked for screen readers. */
function Greeting({ parts, season }) {
  return (
    <span className={styles.greeting}>
      {parts.map((part, i) =>
        part.lang ? (
          <span key={i} lang={part.lang}>
            {part.text}
          </span>
        ) : (
          greetingText(part.text, season)
        ),
      )}
    </span>
  );
}

/**
 * Slim bar above the navigation. Messages are edited in src/data/business.js;
 * in a season (src/data/seasons.js) its greeting comes first.
 */
export default function AnnouncementBar() {
  const season = useSeason();
  const messages = season ? [...season.greetings, ...business.announcements] : business.announcements;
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
            key={`${season?.id ?? 'all'}-${index}`}
            className={styles.message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {typeof messages[index] === 'string' ? (
              messages[index]
            ) : (
              <Greeting parts={messages[index]} season={season} />
            )}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
