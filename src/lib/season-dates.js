import seasons from '@/data/seasons';

// Plain helpers for a season's dates, usable on the server and in the browser.

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const seasonById = (id) => seasons.find((s) => s.id === id) ?? null;

/** "December", or "December and January" for a season across two months. */
export function seasonMonths(season) {
  const a = MONTHS[season.from.month - 1];
  const b = MONTHS[season.to.month - 1];
  return a === b ? a : `${a} and ${b}`;
}

/** "1 to 31 December", "1 January", or "20 December to 5 January". */
export function seasonDates({ from, to }) {
  if (from.month === to.month) {
    return from.day === to.day ? `${from.day} ${MONTHS[from.month - 1]}` : `${from.day} to ${to.day} ${MONTHS[to.month - 1]}`;
  }
  return `${from.day} ${MONTHS[from.month - 1]} to ${to.day} ${MONTHS[to.month - 1]}`;
}
