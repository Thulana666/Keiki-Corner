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

  // Public site URL, used for canonical links, the sitemap and structured data.
  // No domain exists yet: set NEXT_PUBLIC_SITE_URL in .env.production when it does.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',

  logo: {
    // Replace this file with the new official logo (keep the filename),
    // then set its real pixel size here so it is never stretched.
    src: '/images/keiki-corner-logo.png',
    width: 500,
    height: 500,
    alt: 'Keiki Corner logo',
    // Show the name in type beside the logo in the header. Set to false if the
    // new logo has a wordmark that is readable at about 50px tall.
    pairWithName: true,
  },

  contact: {
    // Both numbers appear in every Instagram caption next to "Dm/ Call/ Whatsapp to order".
    phones: [
      { display: '072 484 0509', tel: '+94724840509' },
      { display: '070 153 9807', tel: '+94701539807' },
    ],
    // International format, digits only, for wa.me links.
    whatsappNumber: '94724840509',
    whatsappDisplay: '072 484 0509',
    email: 'dulhari.weerasinghe@gmail.com',
  },

  social: {
    instagram: 'https://www.instagram.com/keiki_corner/',
    instagramHandle: '@keiki_corner',
    facebook: 'https://www.facebook.com/keikicornerbydulhari',
  },

  location: {
    // Every Instagram post is tagged #kelaniya #srilanka. No street address is published.
    area: 'Kelaniya',
    country: 'Sri Lanka',
    countryCode: 'LK',
    streetAddress: null,
    mapEmbedUrl: null,
  },

  // Listed as the page's areas on Facebook. Whether these are delivery or
  // pickup areas is not stated, so the UI asks customers to confirm.
  areasServed: ['Kelaniya', 'Kelanimulla', 'Makola', 'Kadawata', 'Colombo'],

  // Not published. Leave null to hide; e.g. [{ days: 'Mon–Sat', time: '9am–6pm' }].
  hours: null,

  ordering: {
    // Not published. Set a number (e.g. 3) to show "Order at least 3 days ahead".
    noticeDays: null,
    deliveryAvailable: null,
    methods: ['WhatsApp', 'Phone call', 'Instagram DM'],
  },

  // From the Instagram bio. Items without photos are shown as a text list only.
  alsoMadeToOrder: [
    'Eggless cakes',
    'Red velvet cakes',
    'Cheesecakes',
    'Wedding cake pieces',
    'Puddings',
    'Eclairs',
    'Donuts',
  ],

  // Announcement bar messages. Only verified ordering information; no invented offers.
  announcements: [
    'Order by WhatsApp or call 072 484 0509 / 070 153 9807',
    'Every cake is made to order. Tell us your date, theme and size.',
  ],
};

export default business;
