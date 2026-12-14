/**
 * Keiki Corner business configuration.
 *
 * Every value here was checked against the public Instagram profile
 * (@keiki_corner) or Facebook page (keikicornerbydulhari) in December 2026.
 * Values that could not be verified are `null` and the UI hides them.
 * See docs/RESEARCH.md for sources and open questions.
 */

const business = {
  name: 'Keiki Corner',
  tagline: 'Cake delights with taste of heaven',
  // Printed on the brand badge (Instagram/Facebook profile picture): "SINCE 1996".
  established: 1996,
  baker: 'Dulhari Weerasinghe',

  // Public site URL, used for link previews (the logo picture WhatsApp and
  // Facebook show), canonical links, the sitemap and structured data. On Vercel
  // it is the project's production address (keiki-corner.vercel.app, or your own
  // domain once one is added there). NEXT_PUBLIC_SITE_URL overrides it.
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),

  logo: {
    // The official logo, prepared by scripts/brand-assets.mjs from
    // docs/brand/keiki-corner-logo-original.webp. If the file changes, set its
    // real pixel size here so it is never stretched.
    src: '/images/keiki-corner-logo.png',
    width: 900,
    height: 774,
    alt: 'Keiki Corner, cake delights with taste of heaven, since 1996',
    // The logo already carries the name, so the header shows it on its own.
    // Set to true to also print the name in type beside it.
    pairWithName: false,
  },

  contact: {
    // The official business and WhatsApp number, confirmed by the owner
    // (December 2026). It is the only number shown on the site; the older
    // numbers on Instagram are not used.
    phones: [{ display: '072 484 0506', tel: '+94724840506' }],
    // International format, digits only, for wa.me links.
    whatsappNumber: '94724840506',
    whatsappDisplay: '072 484 0506',
    email: 'dulhari.weerasinghe@gmail.com',
  },

  social: {
    instagram: 'https://www.instagram.com/keiki_corner/',
    instagramHandle: '@keiki_corner',
    facebook: 'https://www.facebook.com/keikicornerbydulhari',
  },

  location: {
    // Address and map confirmed by the owner (December 2026).
    streetAddress: 'No. 37, Weerasinghe Mawatha, Waragoda',
    area: 'Kelaniya',
    postalCode: '11300', // from the business's Google Maps listing
    country: 'Sri Lanka',
    countryCode: 'LK',
    // The business's own Google Maps link, and an embeddable map of the same listing.
    mapUrl: 'https://maps.app.goo.gl/iUTpH5LxBoyArnfUA',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Keiki+Corner,+37+Weerasinghe+Mawatha,+Waragoda+Rd,+Kelaniya+11300&output=embed',
  },

  // Listed as the page's areas on Facebook.
  areasServed: ['Kelaniya', 'Kelanimulla', 'Makola', 'Kadawata', 'Colombo'],

  // Confirmed by the owner. The days were not given, so only the times are
  // shown. Add days (e.g. 'Monday to Saturday') to show them on the site and
  // to include the hours in Google search results.
  hours: {
    days: null, // e.g. 'Monday to Saturday'
    dayOfWeek: null, // e.g. ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    opens: '09:00',
    closes: '18:00',
    label: '9.00 a.m. – 6.00 p.m.',
  },

  ordering: {
    // Not confirmed yet. Set a number (e.g. 3) to show "Order at least 3 days ahead".
    noticeDays: null,
    // Confirmed by the owner: mainly pickup; delivery to some nearby places on request.
    pickup: true,
    delivery: 'on-request',
    methods: ['WhatsApp', 'Phone call', 'Instagram DM'],
  },

  // Confirmed by the owner: size, flavour and price are set for each order.
  // These cake types are offered as flavour choices in the order forms.
  cakeTypes: ['Chocolate cake', 'Butter cake', 'Ribbon cake'],

  // Made to order but without a shop page of their own. From the Instagram
  // bio and the owner (December 2026), who adds: "and any kind of cakes".
  // (Wedding cake pieces moved to the shop, December 2026.)
  alsoMadeToOrder: [
    'Eggless cakes',
    'Red velvet cakes',
    'Cheesecakes',
    'Puddings',
    'Eclairs',
    'Donuts',
  ],

  // Announcement bar messages. Only verified information; no invented offers.
  announcements: [
    'Order by WhatsApp or call 072 484 0506',
    'Open 9.00 a.m. – 6.00 p.m. · Pickup from Waragoda, Kelaniya',
    'Every cake is made to order: your size, your flavour, your design.',
  ],
};

export default business;
