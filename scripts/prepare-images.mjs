/**
 * Prepares the Keiki Corner photos for the website.
 *
 *   node scripts/prepare-images.mjs <folder of original photos>
 *
 * - Converts each photo to WebP (max 1600px) in public/images/cakes/
 * - Writes src/data/photos.js with the real pixel size of every photo,
 *   so next/image can reserve space and avoid layout shift.
 * The logo, icons and share image are built separately by scripts/brand-assets.mjs.
 *
 * To add a new cake photo: drop it in the source folder with a descriptive
 * filename, add its alt text to ALT below, and run the script again.
 */
import sharp from 'sharp';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const srcDir = process.argv[2];
if (!srcDir) {
  console.error('Usage: node scripts/prepare-images.mjs <source folder>');
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'public', 'images', 'cakes');
await mkdir(outDir, { recursive: true });

// Alt text describes what is visible in each photo.
const ALT = {
  'anniversary-flowers-1': 'White butter-iced 50th anniversary cake with a cascade of golden handmade sugar flowers and a gold bow',
  'anniversary-flowers-2': 'Side view of a white anniversary cake covered on one side with golden edible flowers, topped with a gold "50"',
  'brownie-box-1': 'Box of chocolate brownies topped with almonds, white chocolate, sprinkles and fresh strawberries',
  'brownie-box-2': 'Brownies treat box with a gold ribbon and the Keiki Corner sticker on the lid',
  'brownie-box-3': 'Open treat box of brownies with almond flakes, chocolate chips and strawberries',
  'brownie-box-4': 'Brownies treat boxes shown from several angles',
  'brownie-box-5': 'Gift-wrapped brownie box tied with a red ribbon',
  'brownie-box-6': 'Brownie gift boxes tied with red ribbons, ready to give',
  'chocolate-celebration-1': 'Chocolate birthday cake with lime-green piped border, dancer silhouette topper and black stars',
  'chocolate-celebration-2': 'Close view of the dancer silhouette topper and "Happy Birthday" plaque on a chocolate cake',
  'chocolate-drip-cupcakes-1': 'Tall chocolate cake with a silver drip, fresh flowers and a "17" topper, surrounded by cupcakes',
  'chocolate-drip-cupcakes-2': 'Sweet seventeen drip cake decorated with fresh pink and white flowers under purple party lights',
  'fondant-butter-cake-1': 'Pink quilted fondant cake with a handmade handbag, eyeshadow palette, lipstick and brush toppers',
  'fondant-butter-cake-2': 'Pink fondant make-up themed cake with a "19" and edible make-up toppers',
  'fondant-butter-cake-3': 'Close view of the edible fondant handbag and eyeshadow palette on a pink quilted cake',
  'fondant-bow-teddy-1': 'Pink first-birthday cake with fondant bow, sugar balls and teddy at a party table',
  'photo-print-cake-1': 'Two-tier birthday cake with green piped grass, orange and yellow butter-icing stripes and a printed picture band',
  'photo-print-cake-2': 'Two-tier gaming-themed 13th birthday cake with printed image band and figure toppers',
  'photo-print-cake-3': 'Front view of a two-tier 13th birthday cake with a printed image around the bottom tier',
  'rainbow-fondant-1': 'Green fondant birthday cake with a rainbow arch, a yellow handmade character topper and letter decorations',
  'rainbow-fondant-2': 'Close view of a handmade yellow fondant character sitting under a fondant rainbow',
  'rainbow-fondant-3': 'Rainbow fondant birthday cake with colourful fondant lettering',
  'rainbow-fondant-4': 'Fondant rainbow, flowers and the child\'s name in colourful letters on a green cake',
  'rose-cupcakes-1': 'Rows of cupcakes with red roses, each in a clear dome',
  'rose-cupcakes-2': 'Cupcake topped with butter icing and an edible red rose in a clear dome',
  'rose-cupcakes-3': 'Single cupcake with an edible red rose on butter icing, in a clear gift dome',
  'rose-cupcakes-4': 'Cupcakes with butter icing and edible red roses on a table',
  'rose-cupcakes-5': 'Cupcake with an edible rose in a dome tied with a red ribbon',
  'sugar-pearl-birthday-1': 'Small white butter-iced 21st birthday cake with a cascade of pink sugar pearls and a silver "21"',
  'teddy-fondant-1': 'Pink birthday cake with a pastel fondant rainbow, handmade pink teddy, butterflies and a gold name plaque',
  'teddy-fondant-2': 'Pastel rainbow and teddy cake decorated with sugar flowers and pearls',
  'teddy-fondant-3': 'Close view of a handmade fondant teddy with a pink bow',
  'teddy-fondant-4': 'Fondant teddy, pastel rainbow and pink butterflies on top of a birthday cake',
};

const files = (await readdir(srcDir)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f));
const photos = {};

for (const file of files.sort()) {
  const id = file.replace(/\.[a-z]+$/i, '');
  if (!ALT[id]) continue; // not a cake photo (logo, cover, etc.)
  const out = path.join(outDir, `${id}.webp`);
  const info = await sharp(path.join(srcDir, file))
    .rotate()
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(out);
  const { data } = await sharp(out).resize(12, 12, { fit: 'inside' }).webp({ quality: 40 }).toBuffer({ resolveWithObject: true });
  photos[id] = {
    src: `/images/cakes/${id}.webp`,
    width: info.width,
    height: info.height,
    alt: ALT[id],
    blurDataURL: `data:image/webp;base64,${data.toString('base64')}`,
  };
  console.log(`${id}: ${info.width}x${info.height}`);
}

const js = `// Generated by scripts/prepare-images.mjs. Edit alt text there, then re-run.
const photos = ${JSON.stringify(photos, null, 2)};

export const photo = (id) => {
  const p = photos[id];
  if (!p) throw new Error(\`Unknown photo id: \${id}\`);
  return { id, ...p };
};

export default photos;
`;
await writeFile(path.join(root, 'src', 'data', 'photos.js'), js);

// The logo, browser icons and share image are built by scripts/brand-assets.mjs.
console.log('photos written; run node scripts/brand-assets.mjs to rebuild the share image');
