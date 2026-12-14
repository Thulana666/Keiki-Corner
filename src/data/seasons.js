/**
 * Seasonal touches that switch themselves on and off every year.
 *
 * Dates are inclusive and follow the calendar in Sri Lanka (Asia/Colombo),
 * whatever time zone a visitor is in. The first season whose dates match
 * today is used.
 *
 * - effect: what moves on the page: 'snow', 'fireworks' or 'petals'.
 * - greetings: shown first in the announcement bar above the menu. Each
 *   greeting is a list of parts; give a part a `lang` ('si' Sinhala,
 *   'ta' Tamil) so screen readers pronounce it properly. `{year}` becomes
 *   the year.
 * - control: the words on the small button that stops or replays the effect.
 * - popup (optional): a picture shown once per visit, a moment after the
 *   page opens, with an order button. Closing it breaks it into snow. Put
 *   the picture in public/images/seasonal/ and give its size in pixels.
 *
 * To preview a season on any day, add ?season=<id> to a page address, for
 * example /?season=sinhala-tamil-new-year, or ?season=off to see none.
 */
const seasons = [
  {
    id: 'christmas',
    from: { month: 12, day: 1 },
    to: { month: 12, day: 31 },
    effect: 'snow',
    greetings: [[{ text: 'Merry Christmas from Keiki Corner' }]],
    control: { stop: 'Stop the snow', start: 'Let it snow' },
    popup: {
      src: '/images/seasonal/christmas-ad.webp',
      width: 1199,
      height: 1312,
      alt: 'Merry Christmas from Keiki Corner. Make your Christmas celebrations sweeter with our delicious, freshly baked cakes. Order your Christmas cake today, for Christmas parties, family gatherings and festive events.',
      label: 'Christmas at Keiki Corner',
      order: {
        label: 'Order your Christmas cake',
        message: 'Hello Keiki Corner! I would like to order a Christmas cake.',
        // Where the "Order Your Christmas Cake Today!" ribbon is drawn on
        // the picture, in % of its width and height; it is clickable too.
        area: { left: 46, top: 55.5, width: 45.5, height: 9.5 },
      },
    },
  },
  {
    id: 'new-year',
    from: { month: 1, day: 1 },
    to: { month: 1, day: 1 },
    effect: 'fireworks',
    greetings: [[{ text: 'Happy New Year {year} from Keiki Corner' }]],
    control: { replay: 'More fireworks' },
  },
  {
    id: 'sinhala-tamil-new-year',
    from: { month: 4, day: 1 },
    to: { month: 4, day: 30 },
    effect: 'petals',
    greetings: [
      [
        { text: 'සුභ අලුත් අවුරුද්දක් වේවා!', lang: 'si' },
        { text: ' · ' },
        { text: 'இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!', lang: 'ta' },
      ],
      [{ text: 'Happy Sinhala and Tamil New Year from Keiki Corner' }],
    ],
    control: { stop: 'Stop the petals', start: 'Let the petals fall' },
  },
];

export default seasons;
