/**
 * Marketing copy for the website.
 *
 * Lines marked PROPOSED are suggested wording from the project brief, not
 * statements made by the business. Facts (year, area, products) come from
 * business.js and products.js so they only need changing in one place.
 */
const copy = {
  hero: {
    kicker: 'A home bakery in Kelaniya, since 1996',
    // PROPOSED
    titleLines: ['Every celebration', 'deserves', 'something sweet.'],
    // PROPOSED
    lead: 'Thoughtfully crafted cakes, made to make your special moments even sweeter.',
    productSlug: 'golden-flower-anniversary-cake',
    sidePhoto: 'rose-cupcakes-3',
  },

  home: {
    // Product slugs for the "Cakes our customers have ordered" grid. The first is shown large.
    featured: [
      'make-up-bag-fondant-cake',
      'pink-sugar-pearl-birthday-cake',
      'brownies-treat-box',
      'rose-cupcakes',
      'rainbow-fondant-birthday-cake',
    ],
  },

  intro: {
    // PROPOSED
    title: 'Celebrating life’s sweetest moments since 1996.',
    // From the business's Facebook page description.
    quote:
      'Keiki Corner serves ready-to-eat slices of heaven, baked just right! We offer you a wide range of scrumptious sweet delights. You can customize your orders just as you wish for all occasions.',
  },

  // Each point is backed by the business's own posts (see docs/RESEARCH.md).
  reasons: [
    {
      title: 'Baking since 1996',
      text: 'Keiki Corner has been baking for celebrations since 1996, the year printed on its badge.',
    },
    {
      title: 'Made to order, your way',
      text: 'Every cake is baked for one occasion. Tell us the theme, colours, name and number and the design is built around them.',
    },
    {
      title: 'Decorations made by hand',
      text: 'Fondant teddies, rainbows, handbags and edible flowers are shaped by hand, then finished with butter icing, sugar pearls or fresh flowers.',
    },
    {
      title: 'Freshly baked',
      text: 'Ribbon cake, butter cake and chocolate cake, freshly baked and filled with butter or chocolate icing.',
    },
  ],

  story: {
    // The founder's own story has not been published anywhere. When Keiki Corner
    // writes it, add paragraphs here, e.g. ['First paragraph…', 'Second…'].
    // The "In Dulhari's words" section on /our-story stays hidden while this is null.
    founder: null,
    // How a cake is made, taken from the wording of the Instagram captions.
    process: [
      {
        title: 'Baked fresh',
        text: 'Ribbon cake, butter cake or chocolate cake, freshly baked for the order.',
        photo: 'chocolate-celebration-1',
      },
      {
        title: 'Filled and covered',
        text: 'Sandwiched with butter or chocolate icing, then covered in butter icing or smooth fondant.',
        photo: 'sugar-pearl-birthday-1',
      },
      {
        title: 'Decorated by hand',
        text: 'Teddies, rainbows, handbags and flowers are shaped by hand, then finished with sugar pearls, drips or fresh flowers.',
        photo: 'teddy-fondant-3',
      },
    ],
  },

  custom: {
    // Examples of what customers have had made their way. Each links to its product.
    examples: [
      {
        title: 'Names and numbers',
        text: 'A gold name plaque, a “21” or a “50”: written, printed or shaped for the person.',
        photo: 'teddy-fondant-1',
        product: 'pastel-rainbow-teddy-cake',
      },
      {
        title: 'A theme they love',
        text: 'A make-up bag, palette and lipstick, all in edible fondant, for a 19th birthday.',
        photo: 'fondant-butter-cake-1',
        product: 'make-up-bag-fondant-cake',
      },
      {
        title: 'Their colours',
        text: 'Rainbow arches, pastel butterflies or a single colour, matched to the party.',
        photo: 'rainbow-fondant-1',
        product: 'rainbow-fondant-birthday-cake',
      },
      {
        title: 'Printed pictures',
        text: 'A printed picture band around the tier for a gaming-themed 13th birthday.',
        photo: 'photo-print-cake-3',
        product: 'two-tier-photo-print-cake',
      },
      {
        title: 'Cupcakes to match',
        text: 'A drip cake with fresh flowers and a ring of matching cupcakes.',
        photo: 'chocolate-drip-cupcakes-1',
        product: 'chocolate-drip-cake-with-cupcakes',
      },
    ],
    // Only answers the business has published. Unknowns point to WhatsApp.
    faqs: [
      {
        q: 'How do I order?',
        a: 'Send us a message on WhatsApp, call 072 484 0509 or 070 153 9807, or send a DM on Instagram. The form on this page writes the WhatsApp message for you.',
      },
      {
        q: 'Do you make eggless cakes?',
        a: 'Yes. Eggless cakes are listed on our Instagram profile. Mention it in your request.',
      },
      {
        q: 'How much does a custom cake cost?',
        a: 'Prices aren’t listed online yet. Send your design, size and date and we’ll reply with a price.',
      },
      {
        q: 'How far ahead should I order?',
        a: 'Message us with your date as early as you can and we’ll tell you whether it’s possible.',
      },
      {
        q: 'Do you deliver?',
        a: 'Delivery details aren’t listed online yet. Our Facebook page lists Kelaniya, Kelanimulla, Makola, Kadawata and Colombo as our areas; send your address and date on WhatsApp and we’ll tell you what’s possible.',
      },
    ],
  },

  orderSteps: [
    {
      title: 'Pick a cake or bring an idea',
      text: 'Choose from the shop, or send a photo or theme you love.',
    },
    {
      title: 'Send your details on WhatsApp',
      text: 'Date, size, quantity and any message for the cake. Our order form writes the message for you.',
    },
    {
      title: 'We confirm with you',
      text: 'Keiki Corner replies on WhatsApp with availability, price and how you will receive your order.',
    },
  ],
};

export default copy;
