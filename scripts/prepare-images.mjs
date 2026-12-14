/**
 * Prepares the Keiki Corner photos for the website.
 *
 *   node scripts/prepare-images.mjs <folder of original photos>
 *
 * - Converts each photo to WebP (max 1600px) in public/images/cakes/
 * - Writes src/data/photos.js with the real pixel size of every photo,
 *   so next/image can reserve space and avoid layout shift.
 * - Builds the Open Graph share image and the favicon from existing assets.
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

// Stand-in logo: the brand's existing badge, cut to its round shape.
const badge = files.find((f) => f.startsWith('profile-badge'));
if (badge) {
  const size = 500;
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2 - 6}" fill="#fff"/></svg>`);
  await sharp(path.join(srcDir, badge))
    .resize(size, size)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile(path.join(root, 'public', 'images', 'keiki-corner-logo.png'));
  console.log('logo stand-in written');
}

// Favicon and Apple touch icon from the logo. `fit: 'contain'` keeps the
// logo's proportions whatever its shape; it is never stretched or cropped.
const logo = path.join(root, 'public', 'images', 'keiki-corner-logo.png');
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
await sharp(logo)
  .resize(512, 512, { fit: 'contain', background: clear })
  .png()
  .toFile(path.join(root, 'src', 'app', 'icon.png'));
await sharp(logo)
  .resize(160, 160, { fit: 'contain', background: '#FFF9F2' })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: '#FFF9F2' })
  .flatten({ background: '#FFF9F2' })
  .png()
  .toFile(path.join(root, 'src', 'app', 'apple-icon.png'));

// Open Graph share image (1200x630): cake photo on the left, cream panel with the logo.
const hero = await sharp(path.join(outDir, 'anniversary-flowers-2.webp'))
  .resize(700, 630, { fit: 'cover', position: 'centre' })
  .toBuffer();
const logoSmall = await sharp(logo).resize(300, 300, { fit: 'contain', background: '#FFF9F2' }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#FFF9F2' } })
  .composite([
    { input: hero, left: 0, top: 0 },
    { input: logoSmall, left: 800, top: 165 },
  ])
  .jpeg({ quality: 86 })
  .toFile(path.join(root, 'public', 'images', 'og-keiki-corner.jpg'));
console.log('icons and share image written');
