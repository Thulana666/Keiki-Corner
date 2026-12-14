'use client';

import { useSyncExternalStore } from 'react';
import seasons from '@/data/seasons';

/** Today's date in Sri Lanka, whatever the visitor's own time zone. */
export function colomboToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return { year: get('year'), month: get('month'), day: get('day') };
}

const key = ({ month, day }) => month * 100 + day;

/** Whether a month and day fall within a season's dates (inclusive). */
export function inSeason(season, date) {
  const from = key(season.from);
  const to = key(season.to);
  const d = key(date);
  return from <= to ? d >= from && d <= to : d >= from || d <= to;
}

/** The season for a date, or null. */
export function seasonOn(date) {
  return seasons.find((s) => inSeason(s, date)) ?? null;
}

/**
 * The year a season's greeting is for: this year while it runs, or the year
 * of its next start when previewed out of season (a New Year preview in
 * December greets the coming year).
 */
export function seasonYear(season, today) {
  const ended = key(today) > key(season.to) && key(season.from) <= key(season.to);
  return ended ? today.year + 1 : today.year;
}

// ?season=<id> (or off) previews a season. Read once per page load, so the
// preview stays while moving between pages with the site's links.
let preview;
function readPreview() {
  if (preview === undefined) {
    preview = new URLSearchParams(window.location.search).get('season');
  }
  return preview;
}

function currentSeason() {
  const wanted = readPreview();
  if (wanted === 'off') return null;
  if (wanted) {
    const match = seasons.find((s) => s.id === wanted);
    if (match) return match;
  }
  return seasonOn(colomboToday());
}

const noSubscribe = () => () => {};

/**
 * The season running today (from src/data/seasons.js), or null. Always null
 * on the server, so static pages stay the same all year and the seasonal
 * touches appear once the page is running in the browser.
 */
export function useSeason() {
  return useSyncExternalStore(noSubscribe, currentSeason, () => null);
}

/**
 * Like useSeason, but undefined until the page is running in the browser, so
 * "not known yet" can be told apart from "no season today".
 */
export function useSeasonSettled() {
  return useSyncExternalStore(noSubscribe, currentSeason, () => undefined);
}

/** A greeting's text with {year} filled in. */
export function greetingText(text, season) {
  return text.includes('{year}') ? text.replace('{year}', seasonYear(season, colomboToday())) : text;
}
