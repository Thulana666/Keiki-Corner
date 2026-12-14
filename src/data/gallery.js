/**
 * Gallery images: every product photo, plus photos that are not shop products.
 * Each item keeps a link back to its product (if any) and its category ids.
 */
import products from './products';
import { photo } from './photos';

const extras = [
  {
    ...photo('fondant-bow-teddy-1'),
    categories: ['birthday', 'fondant'],
    title: 'First birthday cake with fondant bow and teddy',
    product: null,
    source: 'https://www.facebook.com/keikicornerbydulhari',
  },
];

const fromProducts = products.flatMap((p) =>
  p.images.map((img) => ({
    ...img,
    categories: p.categories,
    title: p.name,
    product: p.slug,
    source: p.source,
  })),
);

const gallery = [...fromProducts, ...extras];

/** A hand-picked order for the home page preview (mix of shapes and colours). */
export const homeGalleryIds = [
  'teddy-fondant-4',
  'brownie-box-1',
  'anniversary-flowers-1',
  'rainbow-fondant-2',
  'chocolate-drip-cupcakes-2',
  'rose-cupcakes-4',
  'fondant-butter-cake-3',
  'photo-print-cake-1',
];

export default gallery;
