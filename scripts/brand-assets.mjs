/**
 * Builds the website's logo, browser icons and share image from the official
 * Keiki Corner logo.
 *
 *   node scripts/brand-assets.mjs [path to logo]
 *
 * Default input: docs/brand/keiki-corner-logo-original.webp (kept unchanged).
 *
 * The logo artwork itself is never redrawn, recoloured or stretched. Two
 * things are done to the file:
 *  1. Crop: the empty margin around the artwork is trimmed.
 *  2. Background: plain background pixels connected to the outer edge of the
 *     image are made transparent, so the logo sits on the site's cream
 *     without a grey box. Anything enclosed by the logo's lines stays as it is.
 *
 * Writes:
 *   public/images/keiki-corner-logo.png   (website logo; update business.js if its size changes)
 *   src/app/icon.png, src/app/apple-icon.png
 *   public/images/og-keiki-corner.jpg     (social share image: logo only, no photos)
 */
import sharp from 'sharp';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const input = process.argv[2] || path.join(root, 'docs', 'brand', 'keiki-corner-logo-original.webp');
const CREAM = '#FFF9F2';

const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const at = (x, y) => (y * W + x) * 3;

// Background colour: median of the border pixels.
const border = [];
for (let x = 0; x < W; x += 4) border.push(at(x, 0), at(x, H - 1));
for (let y = 0; y < H; y += 4) border.push(at(0, y), at(W - 1, y));
const median = (c) => border.map((i) => data[i + c]).sort((a, b) => a - b)[border.length >> 1];
const bg = [median(0), median(1), median(2)];
const dist = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);

// 1. Artwork bounds: anything clearly different from the background.
let minX = W, minY = H, maxX = 0, maxY = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (dist(at(x, y)) > 30) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}
const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.02);
const crop = {
  left: Math.max(0, minX - pad),
  top: Math.max(0, minY - pad),
  width: Math.min(W, maxX + pad + 1) - Math.max(0, minX - pad),
  height: Math.min(H, maxY + pad + 1) - Math.max(0, minY - pad),
};

// 2. Background matte: flood fill from the image edge through pixels close to
//    the background colour. Visited pixels fade out; everything else is opaque.
const NEAR = 4; // fully transparent at or below this distance
const FAR = 12; // the fill stops at this distance
const alpha = new Uint8Array(W * H).fill(255);
const seen = new Uint8Array(W * H);
const queue = new Int32Array(W * H);
let head = 0, tail = 0;
const push = (x, y) => {
  const k = y * W + x;
  if (seen[k] || dist(k * 3) >= FAR) return;
  seen[k] = 1;
  queue[tail++] = k;
};
for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); }
for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
while (head < tail) {
  const k = queue[head++];
  const x = k % W, y = (k / W) | 0;
  const d = dist(k * 3);
  alpha[k] = Math.round(255 * Math.min(1, Math.max(0, (d - NEAR) / (FAR - NEAR))));
  if (x > 0) push(x - 1, y);
  if (x < W - 1) push(x + 1, y);
  if (y > 0) push(x, y - 1);
  if (y < H - 1) push(x, y + 1);
}

const rgba = Buffer.alloc(W * H * 4);
for (let k = 0; k < W * H; k++) {
  rgba[k * 4] = data[k * 3];
  rgba[k * 4 + 1] = data[k * 3 + 1];
  rgba[k * 4 + 2] = data[k * 3 + 2];
  rgba[k * 4 + 3] = alpha[k];
}

const LOGO_WIDTH = 900;
const logoPath = path.join(root, 'public', 'images', 'keiki-corner-logo.png');
const logo = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .extract(crop)
  .resize({ width: LOGO_WIDTH }) // keeps the aspect ratio
  .png({ compressionLevel: 9 })
  .toBuffer({ resolveWithObject: true });
await sharp(logo.data).toFile(logoPath);
console.log(`logo: ${logo.info.width}x${logo.info.height} -> public/images/keiki-corner-logo.png`);

// Icons: the whole logo, fitted (never stretched) on cream.
await sharp(logo.data)
  .resize(472, 472, { fit: 'contain', background: CREAM })
  .extend({ top: 20, bottom: 20, left: 20, right: 20, background: CREAM })
  .flatten({ background: CREAM })
  .png()
  .toFile(path.join(root, 'src', 'app', 'icon.png'));
await sharp(logo.data)
  .resize(164, 164, { fit: 'contain', background: CREAM })
  .extend({ top: 8, bottom: 8, left: 8, right: 8, background: CREAM })
  .flatten({ background: CREAM })
  .png()
  .toFile(path.join(root, 'src', 'app', 'apple-icon.png'));

// Share image (1200x630): the logo on cream above a scalloped chocolate edge.
// No photos: real photos of past orders are kept to the Gallery page.
const shareLogo = await sharp(logo.data)
  .resize(600, 500, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer();
const shareMeta = await sharp(shareLogo).metadata();
const scallops = Array.from({ length: 47 }, (_, i) => `<circle cx="${i * 26 + 13}" cy="566" r="13"/>`).join('');
const pearls = Array.from({ length: 23 }, (_, i) => `<circle cx="${i * 52 + 39}" cy="596" r="4"/>`).join('');
const edge = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <g fill="#482416"><rect x="0" y="566" width="1200" height="64"/>${scallops}</g>
    <g fill="#E9878B">${pearls}</g>
  </svg>`,
);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: CREAM } })
  .composite([
    { input: shareLogo, left: Math.round((1200 - shareMeta.width) / 2), top: Math.round((560 - shareMeta.height) / 2) },
    { input: edge, left: 0, top: 0 },
  ])
  .jpeg({ quality: 88 })
  .toFile(path.join(root, 'public', 'images', 'og-keiki-corner.jpg'));
console.log('icons and share image written');
