/**
 * Groups for the shop page. Every cake type in src/data/products.js
 * belongs to one group.
 */

const categories = [
  {
    id: 'cakes',
    name: 'Cakes',
    blurb: 'Chocolate, butter and ribbon cake, freshly baked and decorated to your theme.',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    blurb: 'Wedding cakes, wedding cake structures and wedding cake pieces, planned with you for the day.',
  },
  {
    id: 'small',
    name: 'Small cakes and treats',
    blurb: 'Bento cakes, cupcakes and brownie boxes.',
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id) || null;

export default categories;
