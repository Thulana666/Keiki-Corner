'use client';

import { useEffect, useState } from 'react';
import { Flower2, Snowflake, Sparkles } from 'lucide-react';
import { useSeason } from '@/lib/season';
import { useMedia } from '@/lib/use-media';
import SeasonCanvas from './SeasonCanvas';
import styles from './Seasonal.module.css';

const ICONS = { snow: Snowflake, petals: Flower2, fireworks: Sparkles };

// Storage can be blocked (private browsing); choices then last for this page only.
const storage = (kind) => ({
  get(key) {
    try {
      return window[kind].getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window[kind].setItem(key, value);
    } catch {
      // ignore
    }
  },
});
const saved = storage('localStorage');
const visit = storage('sessionStorage');

/**
 * The season's moving effect and the small button that stops it (snow,
 * petals) or sets off more (fireworks). Seasons and dates are in
 * src/data/seasons.js; the greeting is shown by the announcement bar.
 * Nothing moves for visitors who ask for reduced motion.
 */
export default function SeasonalEffects() {
  const season = useSeason();
  const reduce = useMedia('(prefers-reduced-motion: reduce)');
  if (!season || reduce) return null;
  return <SeasonLayer key={season.id} season={season} />;
}

function SeasonLayer({ season }) {
  const { effect, control } = season;
  const Icon = ICONS[effect];
  const storeKey = `kc-season-${season.id}`;
  const replayable = effect === 'fireworks';

  // Snow and petals remember being stopped; fireworks put on their show
  // once per visit, and the button sets off another.
  const [playing, setPlaying] = useState(() => replayable || saved.get(storeKey) !== 'off');
  const [firstShow] = useState(() => replayable && !visit.get(storeKey));
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    if (replayable) visit.set(storeKey, 'shown');
  }, [replayable, storeKey]);

  const onClick = () => {
    if (replayable) {
      setReplay((n) => n + 1);
      return;
    }
    saved.set(storeKey, playing ? 'off' : 'on');
    setPlaying(!playing);
  };

  const label = replayable ? control.replay : playing ? control.stop : control.start;

  return (
    <>
      <SeasonCanvas effect={effect} playing={playing} replay={replay} firstShow={firstShow} />
      <button
        type="button"
        className={`liquid-glass glass-lens ${styles.control}`}
        data-off={!playing || undefined}
        onClick={onClick}
      >
        <span className={styles.icon} aria-hidden="true">
          <Icon size={16} strokeWidth={1.8} />
        </span>
        <span className={styles.label}>{label}</span>
      </button>
    </>
  );
}
