/**
 * Keiki Corner shop: the cake types the business makes, as confirmed by the
 * owner (December 2026). Each type has its own page and order form.
 *
 * - Descriptions use the wording of the business's own Instagram captions.
 *   Types with no caption yet (wedding cakes, structures, wedding cake pieces,
 *   bento cakes) only
 *   say that they are made to order.
 * - Pictures are drawings (`art`, see src/components/CakeArt): a stock photo
 *   here would look like a Keiki Corner product. Real photos of past orders
 *   are on the Gallery page only, linked by `slug`.
 * - Unverified fields are `null`: the UI hides them or says "on request".
 *
 * Field guide
 *   group            id from src/data/categories.js
 *   kind             'cake' | 'cupcakes' | 'pieces' | 'treat-box' (wording of the order form)
 *   price            number (LKR) or null  → null shows "Price on request"
 *   availableSizes   array of strings or null → null shows a free-text size box
 *   availableFlavours array of strings or null → cakes otherwise offer the bakery's cake types
 *   customisable     true / false / null (unknown)
 *   availability     'made-to-order' | 'available' | 'unavailable'
 *   season           optional id from src/data/seasons.js: the cake is listed
 *                    only while that season runs, every year
 *   nameInText       optional: the name as written mid-sentence, when it
 *                    keeps its capital ("Christmas cake"); otherwise lower case
 */

const products = [
  // Seasonal cakes come first, so they lead the lists while they are shown.
  {
    id: 'kc-christmas',
    slug: 'christmas-cake',
    name: 'Christmas cake',
    nameInText: 'Christmas cake',
    season: 'christmas',
    group: 'cakes',
    kind: 'cake',
    art: 'christmas-cake',
    shortDescription: 'A freshly baked cake for Christmas parties, family gatherings and festive events.',
    description:
      'Make your Christmas celebrations sweeter with a freshly baked cake from Keiki Corner, for Christmas parties, family gatherings and festive events. Tell us the size, flavour and design you would like, and we will confirm the price on WhatsApp.',
    details: [],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-avurudu',
    slug: 'avurudu-cake',
    name: 'Avurudu cake',
    nameInText: 'Avurudu cake',
    season: 'sinhala-tamil-new-year',
    group: 'cakes',
    kind: 'cake',
    art: 'avurudu-cake',
    shortDescription: 'A cake for the Sinhala and Tamil New Year, made to order.',
    description:
      'Celebrate the Sinhala and Tamil New Year with a cake from Keiki Corner, for your family and your Avurudu visits. Tell us the size, flavour and design you would like, and we will confirm the price on WhatsApp.',
    details: [],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-chocolate',
    slug: 'chocolate-cake',
    name: 'Chocolate cake',
    group: 'cakes',
    kind: 'cake',
    art: 'chocolate-cake',
    shortDescription: 'Chocolate cake filled with chocolate icing, finished in butter icing or a chocolate drip.',
    description:
      'Freshly baked chocolate cake, sandwiched with chocolate icing and covered with butter icing. It can also be topped with a chocolate drip and decorated with fresh flowers. The size, design and decoration are made to your order.',
    details: [
      { label: 'Cake', value: 'Chocolate cake' },
      { label: 'Filling', value: 'Chocolate icing' },
      { label: 'Covering', value: 'Butter icing' },
      { label: 'Finishes we have made', value: 'Chocolate drip, fresh flowers, toppers' },
    ],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-butter',
    slug: 'butter-cake',
    name: 'Butter cake',
    group: 'cakes',
    kind: 'cake',
    art: 'butter-cake',
    shortDescription: 'Butter cake filled with butter icing, covered in fondant or butter icing.',
    description:
      'Freshly baked butter cake, sandwiched with butter icing and covered with fondant icing or butter icing. We have decorated it with handmade edible toppers and with printed images. The size, design and decoration are made to your order.',
    details: [
      { label: 'Cake', value: 'Butter cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Fondant or butter icing' },
      { label: 'Decorations we have made', value: 'Handmade edible toppers, printed images' },
    ],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-ribbon',
    slug: 'ribbon-cake',
    name: 'Ribbon cake',
    group: 'cakes',
    kind: 'cake',
    art: 'ribbon-cake',
    shortDescription: 'Ribbon cake filled with butter icing, covered in butter icing or fondant.',
    description:
      'Freshly baked ribbon cake, sandwiched with butter icing and covered with butter icing or fondant icing. We have decorated it with edible handmade flowers, sugar balls and handmade fondant toppers. The size, design and decoration are made to your order.',
    details: [
      { label: 'Cake', value: 'Ribbon cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Butter or fondant icing' },
      { label: 'Decorations we have made', value: 'Handmade flowers, sugar balls, fondant toppers' },
    ],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-wedding',
    slug: 'wedding-cake',
    name: 'Wedding cake',
    group: 'wedding',
    kind: 'cake',
    art: 'wedding-cake',
    shortDescription: 'Wedding cakes, made to order for your day.',
    description:
      'Wedding cakes are made to order. Send us your wedding date, how many guests you are expecting and your design idea on WhatsApp, and we will talk through the size, flavour and price with you.',
    details: [],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-wedding-structure',
    slug: 'wedding-cake-structure',
    name: 'Wedding cake structure',
    group: 'wedding',
    kind: 'cake',
    art: 'wedding-cake-structure',
    shortDescription: 'Wedding cake structures, made to order to match your wedding.',
    description:
      'Wedding cake structures are made to order. Tell us your wedding date, colours and design idea on WhatsApp and we will plan it with you. We also make wedding cake pieces.',
    details: [],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-wedding-pieces',
    slug: 'wedding-cake-pieces',
    name: 'Wedding cake pieces',
    group: 'wedding',
    kind: 'pieces',
    art: 'wedding-cake-pieces',
    shortDescription: 'Wedding cake pieces, made to order for your guests.',
    description:
      'Wedding cake pieces are made to order. Send us your wedding date, how many pieces you need and your design idea on WhatsApp, and we will talk through the flavour, wrapping and price with you.',
    details: [],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-bento',
    slug: 'bento-cake',
    name: 'Bento cake',
    group: 'small',
    kind: 'cake',
    art: 'bento-cake',
    shortDescription: 'Small bento cakes, made to order with your design and message.',
    description:
      'Bento cakes are made to order. Send us the design, colours and any message you would like on it, and we will confirm the flavour and price on WhatsApp.',
    details: [],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-cupcakes',
    slug: 'cupcakes',
    name: 'Cupcakes',
    group: 'small',
    kind: 'cupcakes',
    art: 'cupcakes',
    shortDescription: 'Cupcakes topped with butter icing and edible roses.',
    description:
      'Cupcakes topped with butter icing and decorated with edible roses. We have packed them one by one in clear domes, and made them to match a cake.',
    details: [
      { label: 'Topping', value: 'Butter icing' },
      { label: 'Decoration', value: 'Edible roses' },
    ],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    availability: 'made-to-order',
  },
  {
    id: 'kc-brownies',
    slug: 'brownies',
    name: 'Brownies',
    group: 'small',
    kind: 'treat-box',
    art: 'brownies',
    shortDescription: 'Chocolate brownies, packed in a gift box.',
    description:
      'Surprise your loved ones with a special treat: a box of chocolate brownies from Keiki Corner, made to enjoy together. Boxes we have made were topped with nuts, chocolate and strawberries and tied with a ribbon for gifting.',
    details: [
      { label: 'Contents', value: 'Chocolate brownies' },
      { label: 'Packed in', value: 'Gift box' },
    ],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: null,
    availability: 'made-to-order',
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug) || null;
export const productsInGroup = (id) => products.filter((p) => p.group === id);
/** The cakes listed all year (not the seasonal ones). */
export const yearRoundProducts = products.filter((p) => !p.season);
/** Other year-round types from the same group first, then the rest. */
export const relatedProducts = (product, count = 3) =>
  [
    ...yearRoundProducts.filter((p) => p.group === product.group),
    ...yearRoundProducts.filter((p) => p.group !== product.group),
  ]
    .filter((p) => p.slug !== product.slug)
    .slice(0, count);
/** The cake's name mid-sentence: "ribbon cake", but "Christmas cake". */
export const nameInText = (product) => product.nameInText ?? product.name.toLowerCase();
/** Plural mid-sentence: "ribbon cakes", but "wedding cake pieces" stays as it is. */
export const pluralInText = (product) => {
  const text = nameInText(product);
  return text.endsWith('s') ? text : `${text}s`;
};
/** "a ribbon cake", "an Avurudu cake". */
export const withArticle = (text) => `${/^[aeiou]/i.test(text) ? 'an' : 'a'} ${text}`;

export default products;
