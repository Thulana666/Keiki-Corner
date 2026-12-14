/**
 * Gallery: photos of past orders. Most come from the Keiki Corner Instagram
 * and were cleaned of the old watermark and logo badge before use (see
 * docs/RESEARCH.md); orders with `source: null` are original photos sent
 * by the business (December 2026).
 *
 * This is the only page with photos of real Keiki Corner cakes.
 * `types` are cake type slugs from src/data/products.js, used for the
 * filters and for the "past orders" links on each shop page.
 */
import { photo } from './photos';

const orders = [
  {
    title: 'Yellow daisy 21st birthday cake',
    types: ['butter-cake'],
    source: null,
    photos: ['daisy-21st-1'],
  },
  {
    title: 'Lilac fondant 9th birthday cake',
    types: ['butter-cake'],
    source: null,
    photos: ['lilac-fondant-9th-1'],
  },
  {
    title: 'Pastel rainbow and teddy birthday cake',
    types: ['ribbon-cake'],
    source: 'https://www.instagram.com/keiki_corner/p/CkLENxNoAb5/',
    photos: ['teddy-fondant-4', 'teddy-fondant-3'],
  },
  {
    title: 'Chocolate drip cake with matching cupcakes',
    types: ['chocolate-cake', 'cupcakes'],
    source: 'https://www.instagram.com/keiki_corner/p/C3MSTpvS_vK/',
    photos: ['chocolate-drip-cupcakes-1', 'chocolate-drip-cupcakes-2'],
  },
  {
    title: 'Golden flower 50th anniversary cake',
    types: ['ribbon-cake'],
    source: 'https://www.instagram.com/keiki_corner/p/C9jGmFFSv6o/',
    photos: ['anniversary-flowers-1', 'anniversary-flowers-2'],
  },
  {
    title: 'Brownies treat box',
    types: ['brownies'],
    source: 'https://www.instagram.com/keiki_corner/p/Chz1pGxviKf/',
    photos: ['brownie-box-3', 'brownie-box-4'],
  },
  {
    title: 'Make-up bag fondant cake',
    types: ['butter-cake'],
    source: 'https://www.instagram.com/keiki_corner/p/CuqSM0yS4DM/',
    photos: ['fondant-butter-cake-1'],
  },
  {
    title: 'Rainbow fondant birthday cake',
    types: ['ribbon-cake'],
    source: 'https://www.instagram.com/keiki_corner/p/CsMUFHMIuU2/',
    photos: ['rainbow-fondant-1', 'rainbow-fondant-2', 'rainbow-fondant-4'],
  },
  {
    title: 'Rose cupcakes',
    types: ['cupcakes'],
    source: 'https://www.instagram.com/keiki_corner/p/Chz4ZB_veEP/',
    photos: ['rose-cupcakes-3', 'rose-cupcakes-4', 'rose-cupcakes-2', 'rose-cupcakes-1'],
  },
  {
    title: 'Pink sugar pearl 21st birthday cake',
    types: ['ribbon-cake'],
    source: 'https://www.instagram.com/keiki_corner/p/C-O8GC3SKh2/',
    photos: ['sugar-pearl-birthday-1'],
  },
  {
    title: 'Chocolate celebration cake',
    types: ['chocolate-cake'],
    source: 'https://www.instagram.com/keiki_corner/p/C9QEbccyKgr/',
    photos: ['chocolate-celebration-1', 'chocolate-celebration-2'],
  },
];

// The first photo of every order, then the rest, so the top of the page
// shows one photo of each cake before the close-ups.
const firsts = orders.map((o) => ({ order: o, id: o.photos[0] }));
const rest = orders.flatMap((o) => o.photos.slice(1).map((id) => ({ order: o, id })));

const gallery = [...firsts, ...rest].map(({ order, id }) => ({
  ...photo(id),
  title: order.title,
  types: order.types,
  source: order.source,
}));

/** Number of gallery photos for a cake type slug. */
export const galleryCount = (type) => gallery.filter((g) => g.types.includes(type)).length;

export default gallery;
