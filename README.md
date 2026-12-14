# Keiki Corner website

Website for **Keiki Corner**, a home bakery in Kelaniya, Sri Lanka: *Cake delights with taste of heaven*, since 1996.

Customers browse real Keiki Corner cakes and order through WhatsApp. There is no online payment: every order form writes a WhatsApp message in the bakery's format, and the bakery confirms availability and price in the chat.

Built with Next.js 16 (App Router), React 19, JavaScript, CSS Modules, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (every page is prerendered)
npm run start    # serve the production build
npm run lint
```

Before going live, set the public address of the site so canonical links, the sitemap and social previews use it:

```bash
# .env.production
NEXT_PUBLIC_SITE_URL=https://your-domain.lk
```

## Pages

| Path | What it is |
|---|---|
| `/` | Home: hero, introduction, featured cakes, categories, signature cakes, why Keiki Corner, gallery, Instagram, order steps |
| `/shop` | All cakes with search, category filter and sort. Filters live in the URL, e.g. `/shop?category=chocolate&sort=newest` |
| `/shop/[slug]` | One cake: photos, description, details, WhatsApp order form, related cakes |
| `/custom-cakes` | Examples of customised cakes, a custom-cake request form, FAQ |
| `/gallery` | Every photo, filterable, with a full-screen viewer |
| `/our-story` | Verified facts about the bakery and how a cake is made |
| `/contact` | WhatsApp, phones, email, Instagram, Facebook, area, and a message form |

`sitemap.xml`, `robots.txt` and `manifest.webmanifest` are generated from the same data.

## Where to change things

Everything the business might want to edit is in `src/data/`. Each file has comments at the top.

| File | Holds |
|---|---|
| `business.js` | Name, tagline, year, phone numbers, WhatsApp number, email, social links, address and map, opening hours, pickup and delivery, cake flavours offered in the order forms, advance-notice days, announcement bar messages |
| `products.js` | The cakes. `price`, `availableSizes` and `availableFlavours` are `null` until confirmed, and the site shows "Price on request" and free-text fields |
| `categories.js` | Shop categories and their cover photos |
| `gallery.js` | Extra gallery photos and the home-page gallery selection |
| `testimonials.js` | Customer reviews. Empty, so the section is hidden. Add only real reviews with the customer's permission |
| `site-copy.js` | Headlines and text: hero, introduction, reasons, order steps, Our Story, custom-cake examples and FAQ |
| `navigation.js` | Menu links |

Fields set to `null` are hidden on the site. For example, setting `ordering.noticeDays` or `hours.days` in `business.js` makes them appear; adding paragraphs to `story.founder` in `site-copy.js` adds a founder section to Our Story.

## The logo

The official logo is kept unchanged in `docs/brand/keiki-corner-logo-original.webp`. The website uses `public/images/keiki-corner-logo.png`, made from it by:

```
node scripts/brand-assets.mjs
```

The script only trims the empty margin and makes the plain background around the logo transparent, so it sits on the site's cream. It never redraws, recolours or stretches the artwork. It also rebuilds the browser icons (`src/app/icon.png`, `src/app/apple-icon.png`) and the social-share image (`public/images/og-keiki-corner.jpg`).

To use a different logo file, run `node scripts/brand-assets.mjs path/to/logo.png`, then set `logo.width` and `logo.height` in `src/data/business.js` to the size it prints. The logo is made for light backgrounds; in the dark footer it sits on a cream card.

## Adding or updating photos

Photos are converted to WebP with blur placeholders by a script:

1. Put the original photos in a folder, named the way the script expects (see the `ALT` map at the top of `scripts/prepare-images.mjs`), and add an alt-text line for each new photo.
2. Run `node scripts/prepare-images.mjs <folder>`.
3. It writes `public/images/cakes/*.webp` and regenerates `src/data/photos.js`. If you change the photo used in the share image, run `node scripts/brand-assets.mjs` too.
4. Use the photo ids in `products.js` with `photo('your-photo-id')`.

Use only Keiki Corner's own photos.

## Facts and sources

`docs/RESEARCH.md` lists every fact on the site with its source (the Instagram and Facebook pages), what still needs the business to confirm (advance-order notice, opening days and more), and which lines are proposed marketing copy.

## Project layout

```
src/
  app/            pages, metadata, sitemap, robots, icons
  components/     one folder per component (JSX + CSS module)
  data/           all business content
  lib/            WhatsApp message builders, formatting, SEO helpers
  styles/         design tokens and global styles
public/images/    logo, cake photos, social-share image
scripts/          photo preparation
docs/             research notes
```
