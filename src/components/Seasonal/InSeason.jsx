'use client';

import { useSeasonSettled } from '@/lib/season';

/**
 * Shows its children only while the season `season` (an id from
 * src/data/seasons.js) is running, and `fallback` the rest of the year.
 *
 * Static pages can't know the date, so until the page is running in the
 * browser this shows `fallback`, or the children when `assume` is set. Lists
 * leave a seasonal cake out until then; a seasonal cake's own page keeps its
 * order form, so December visitors never see an "out of season" flash.
 */
export default function InSeason({ season, children, fallback = null, assume = false }) {
  const current = useSeasonSettled();
  const on = current === undefined ? assume : current?.id === season;
  return on ? children : fallback;
}
