/**
 * Keiki Corner product catalogue.
 *
 * Every product is a cake the business has posted on Instagram or Facebook.
 * - `captionTitle` and `description` follow the business's own caption.
 * - `name` is a short descriptive name built from the caption and photo,
 *   because most posts are simply titled "Birthday Cake". Rename freely.
 * - Unverified fields are `null`: the UI hides them or says "on request".
 *
 * Field guide
 *   price            number (LKR) or null  → null shows "Price on request"
 *   availableSizes   array of strings or null → null shows a free-text size box
 *   availableFlavours array of strings or null → a choice is shown only if 2+
 *   customisable     true / false / null (unknown)
 *   availability     'made-to-order' | 'available' | 'unavailable'
 *   kind             'cake' | 'cupcakes' | 'treat-box' (wording of the order form)
 */
import { photo } from './photos';

const products = [
  {
    id: 'kc-001',
    slug: 'golden-flower-anniversary-cake',
    name: 'Golden Flower Anniversary Cake',
    captionTitle: 'Anniversary Cake',
    category: 'anniversary',
    categories: ['anniversary'],
    kind: 'cake',
    shortDescription: 'Butter-iced ribbon cake with a cascade of handmade edible flowers.',
    description:
      'Freshly baked ribbon cake sandwiched with butter icing and covered with butter icing, then decorated with edible handmade flowers. This one was made for a 50th anniversary, finished in gold.',
    details: [
      { label: 'Cake', value: 'Ribbon cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Butter icing' },
      { label: 'Decoration', value: 'Edible handmade flowers' },
    ],
    images: [photo('anniversary-flowers-2'), photo('anniversary-flowers-1')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: true,
    signature: true,
    availability: 'made-to-order',
    postedOn: '2024-07-17',
    source: 'https://www.instagram.com/keiki_corner/p/C9jGmFFSv6o/',
  },
  {
    id: 'kc-002',
    slug: 'chocolate-drip-cake-with-cupcakes',
    name: 'Chocolate Drip Cake with Cupcakes',
    captionTitle: 'Customized birthday cake with cup cakes',
    category: 'chocolate',
    categories: ['chocolate', 'birthday', 'cupcakes'],
    kind: 'cake',
    shortDescription: 'Chocolate cake with a drip finish and fresh flowers, served with matching cupcakes.',
    description:
      'Customised birthday cake with cupcakes. Chocolate cake topped with dripping and decorated with fresh flowers. This set was made for a sweet seventeen.',
    details: [
      { label: 'Cake', value: 'Chocolate cake' },
      { label: 'Finish', value: 'Drip' },
      { label: 'Decoration', value: 'Fresh flowers' },
      { label: 'Served with', value: 'Cupcakes' },
    ],
    images: [photo('chocolate-drip-cupcakes-1'), photo('chocolate-drip-cupcakes-2')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: true,
    signature: true,
    availability: 'made-to-order',
    postedOn: '2024-02-10',
    source: 'https://www.instagram.com/keiki_corner/p/C3MSTpvS_vK/',
  },
  {
    id: 'kc-003',
    slug: 'pastel-rainbow-teddy-cake',
    name: 'Pastel Rainbow Teddy Cake',
    captionTitle: 'Birthday Cake',
    category: 'fondant',
    categories: ['fondant', 'birthday'],
    kind: 'cake',
    shortDescription: 'Fondant-covered ribbon cake with a handmade teddy, pastel rainbow and butterflies.',
    description:
      'Freshly baked ribbon cake sandwiched with butter icing, covered with fondant icing and decorated with handmade edible toppers: a pink teddy with a bow, a pastel rainbow, butterflies, flowers and a name plaque.',
    details: [
      { label: 'Cake', value: 'Ribbon cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Fondant icing' },
      { label: 'Decoration', value: 'Handmade edible toppers' },
    ],
    images: [photo('teddy-fondant-1'), photo('teddy-fondant-3'), photo('teddy-fondant-4'), photo('teddy-fondant-2')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: true,
    signature: true,
    availability: 'made-to-order',
    postedOn: '2022-10-26',
    source: 'https://www.instagram.com/keiki_corner/p/CkLENxNoAb5/',
  },
  {
    id: 'kc-004',
    slug: 'pink-sugar-pearl-birthday-cake',
    name: 'Pink Sugar Pearl Birthday Cake',
    captionTitle: 'Birthday Cake',
    category: 'birthday',
    categories: ['birthday'],
    kind: 'cake',
    shortDescription: 'Butter-iced ribbon cake with a cascade of pink edible sugar balls.',
    description:
      'Freshly baked ribbon cake sandwiched with butter icing and covered with butter icing, decorated with edible sugar balls. Shown here for a 21st birthday.',
    details: [
      { label: 'Cake', value: 'Ribbon cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Butter icing' },
      { label: 'Decoration', value: 'Edible sugar balls' },
    ],
    images: [photo('sugar-pearl-birthday-1')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: true,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2024-08-03',
    source: 'https://www.instagram.com/keiki_corner/p/C-O8GC3SKh2/',
  },
  {
    id: 'kc-005',
    slug: 'chocolate-celebration-cake',
    name: 'Chocolate Celebration Cake',
    captionTitle: 'Birthday Cake',
    category: 'chocolate',
    categories: ['chocolate', 'birthday'],
    kind: 'cake',
    shortDescription: 'Chocolate cake layered with chocolate icing and covered in butter icing.',
    description:
      'Freshly baked chocolate cake sandwiched with chocolate icing and covered with butter icing. This one was themed for a dance-fitness lover, with a silhouette topper and stars.',
    details: [
      { label: 'Cake', value: 'Chocolate cake' },
      { label: 'Filling', value: 'Chocolate icing' },
      { label: 'Covering', value: 'Butter icing' },
    ],
    images: [photo('chocolate-celebration-1'), photo('chocolate-celebration-2')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: false,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2024-07-10',
    source: 'https://www.instagram.com/keiki_corner/p/C9QEbccyKgr/',
  },
  {
    id: 'kc-006',
    slug: 'make-up-bag-fondant-cake',
    name: 'Make-up Bag Fondant Cake',
    captionTitle: 'Birthday Cake',
    category: 'fondant',
    categories: ['fondant', 'birthday'],
    kind: 'cake',
    shortDescription: 'Quilted pink fondant cake with a handmade handbag, palette and lipstick.',
    description:
      'Freshly baked butter cake sandwiched with butter icing, covered with fondant icing and decorated with handmade edible toppers. The quilted pink finish carries a fondant handbag, eyeshadow palette, lipstick and brushes.',
    details: [
      { label: 'Cake', value: 'Butter cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Fondant icing' },
      { label: 'Decoration', value: 'Handmade edible toppers' },
    ],
    images: [photo('fondant-butter-cake-1'), photo('fondant-butter-cake-3'), photo('fondant-butter-cake-2')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: true,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2023-07-13',
    source: 'https://www.instagram.com/keiki_corner/p/CuqSM0yS4DM/',
  },
  {
    id: 'kc-007',
    slug: 'rainbow-fondant-birthday-cake',
    name: 'Rainbow Fondant Birthday Cake',
    captionTitle: 'Birthday Cake',
    category: 'fondant',
    categories: ['fondant', 'birthday'],
    kind: 'cake',
    shortDescription: 'Ribbon cake in green fondant with a rainbow arch and handmade character topper.',
    description:
      'Freshly baked ribbon cake sandwiched with butter icing, covered with fondant icing and decorated with handmade edible toppers: a rainbow arch, a character figure, flowers and the birthday child’s name. Made for a second birthday.',
    details: [
      { label: 'Cake', value: 'Ribbon cake' },
      { label: 'Filling', value: 'Butter icing' },
      { label: 'Covering', value: 'Fondant icing' },
      { label: 'Decoration', value: 'Handmade edible toppers' },
    ],
    images: [photo('rainbow-fondant-1'), photo('rainbow-fondant-2'), photo('rainbow-fondant-3'), photo('rainbow-fondant-4')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: false,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2023-05-13',
    source: 'https://www.instagram.com/keiki_corner/p/CsMUFHMIuU2/',
  },
  {
    id: 'kc-008',
    slug: 'two-tier-photo-print-cake',
    name: 'Two-Tier Photo Print Cake',
    captionTitle: 'Birthday cake',
    category: 'birthday',
    categories: ['birthday'],
    kind: 'cake',
    shortDescription: 'Two tiers of butter cake in piped butter icing, wrapped with a printed image.',
    description:
      'Freshly baked butter cake topped with butter icing and decorated with printed images. This two-tier cake was made for a 13th birthday, with piped grass and a game-themed print.',
    details: [
      { label: 'Cake', value: 'Butter cake' },
      { label: 'Covering', value: 'Butter icing' },
      { label: 'Decoration', value: 'Printed images' },
    ],
    images: [photo('photo-print-cake-1'), photo('photo-print-cake-3'), photo('photo-print-cake-2')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: false,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2022-08-28',
    source: 'https://www.instagram.com/keiki_corner/p/Chz1FJ3vMCH/',
  },
  {
    id: 'kc-009',
    slug: 'rose-cupcakes',
    name: 'Rose Cupcakes',
    captionTitle: 'Cup Cakes',
    category: 'cupcakes',
    categories: ['cupcakes'],
    kind: 'cupcakes',
    shortDescription: 'Cupcakes topped with butter icing and an edible red rose.',
    description:
      'Cupcakes topped with butter icing and decorated with edible roses. Shown here packed one by one in clear domes.',
    details: [
      { label: 'Topping', value: 'Butter icing' },
      { label: 'Decoration', value: 'Edible roses' },
    ],
    images: [photo('rose-cupcakes-3'), photo('rose-cupcakes-4'), photo('rose-cupcakes-2'), photo('rose-cupcakes-5'), photo('rose-cupcakes-1')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: true,
    featured: true,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2022-08-28',
    source: 'https://www.instagram.com/keiki_corner/p/Chz4ZB_veEP/',
  },
  {
    id: 'kc-010',
    slug: 'brownies-treat-box',
    name: 'Brownies Treat Box',
    captionTitle: 'Brownies Treat Box',
    category: 'treats',
    categories: ['treats', 'chocolate'],
    kind: 'treat-box',
    shortDescription: 'A gift box of chocolate brownies, made for sharing.',
    description:
      'Surprise your loved ones with a special treat: a box of chocolate brownies from Keiki Corner, made to enjoy together. The boxes shown are topped with nuts, chocolate and strawberries and tied with ribbon for gifting.',
    details: [
      { label: 'Contents', value: 'Chocolate brownies' },
      { label: 'Packed in', value: 'Gift box' },
    ],
    images: [photo('brownie-box-1'), photo('brownie-box-3'), photo('brownie-box-2'), photo('brownie-box-5'), photo('brownie-box-6')],
    price: null,
    availableSizes: null,
    availableFlavours: null,
    customisable: null,
    featured: true,
    signature: false,
    availability: 'made-to-order',
    postedOn: '2022-08-28',
    source: 'https://www.instagram.com/keiki_corner/p/Chz1pGxviKf/',
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug) || null;
export const featuredProducts = () => products.filter((p) => p.featured);
export const signatureProducts = () => products.filter((p) => p.signature);
export const productsInCategory = (id) => products.filter((p) => p.categories.includes(id));
export const relatedProducts = (product, count = 3) =>
  products
    .filter((p) => p.slug !== product.slug)
    .map((p) => ({ p, score: p.categories.filter((c) => product.categories.includes(c)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ p }) => p);

export default products;
