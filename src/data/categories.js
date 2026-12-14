/**
 * Shop categories. Only categories with real, photographed products
 * from the Keiki Corner Instagram/Facebook pages are listed.
 * `cover` is a photo id from src/data/photos.js.
 */

const categories = [
  {
    id: 'birthday',
    name: 'Birthday Cakes',
    short: 'Birthday',
    blurb: 'Butter-iced, fondant-covered and photo-printed cakes for first birthdays, sweet seventeens and twenty-firsts.',
    cover: 'teddy-fondant-1',
  },
  {
    id: 'fondant',
    name: 'Fondant & Topper Cakes',
    short: 'Fondant',
    blurb: 'Smooth fondant finishes with handmade edible toppers: teddies, rainbows and bows.',
    cover: 'rainbow-fondant-1',
  },
  {
    id: 'chocolate',
    name: 'Chocolate Cakes',
    short: 'Chocolate',
    blurb: 'Chocolate cake with chocolate icing, finished with butter icing or a chocolate drip.',
    cover: 'chocolate-drip-cupcakes-1',
  },
  {
    id: 'anniversary',
    name: 'Anniversary Cakes',
    short: 'Anniversary',
    blurb: 'Butter-iced cakes decorated with edible handmade flowers, for milestone years.',
    cover: 'anniversary-flowers-2',
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    short: 'Cupcakes',
    blurb: 'Cupcakes topped with butter icing and edible roses, on their own or alongside a cake.',
    cover: 'rose-cupcakes-3',
  },
  {
    id: 'treats',
    name: 'Brownies & Treat Boxes',
    short: 'Treat boxes',
    blurb: 'Chocolate brownie boxes made for gifting.',
    cover: 'brownie-box-1',
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id) || null;

export default categories;
