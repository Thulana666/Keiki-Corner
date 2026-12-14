# Keiki Corner website

Website for **Keiki Corner**, a home bakery in Kelaniya, Sri Lanka: *Cake delights with taste of heaven*, since 1996.

Customers pick a cake type and order through WhatsApp. There is no online payment: every order form writes a WhatsApp message in the bakery's format, and the bakery confirms availability and price in the chat.

Built with Next.js 16 (App Router), React 19, JavaScript, CSS Modules, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (every page is prerendered)
npm run start    # serve the production build
npm run lint
```

The site is live at https://keiki-corner.vercel.app. Vercel builds it from the `main` branch on GitHub, so every push updates the live site.

The site's public address is used for link previews (the logo picture WhatsApp and Facebook show when the link is shared), canonical links, the sitemap and structured data. On Vercel it is picked up automatically from the project's production address, including your own domain once one is added in Vercel. To use a different address, set it yourself:

```bash
# .env.production, or the project's environment variables in Vercel
NEXT_PUBLIC_SITE_URL=https://your-domain.lk
```

## Pages

| Path | What it is |
|---|---|
| `/` | Home: hero, introduction, a scroll interlude, the cake types on a turning stand, why Keiki Corner, a link to past orders, order steps |
| `/shop` | The eight cake types in three groups: cakes, wedding, small cakes and treats, plus the Christmas cake in December and the Avurudu cake in April |
| `/shop/[slug]` | One cake type: drawing, description, details, a link to its past orders in the gallery, WhatsApp order form |
| `/custom-cakes` | What customers have had made their way, a custom-cake request form, FAQ |
| `/gallery` | Photos of past orders, filterable by cake type (e.g. `/gallery?type=ribbon-cake`), with a full-screen viewer |
| `/our-story` | Verified facts about the bakery, how a cake is made, and the cake book (every cake type, page by page) |
| `/contact` | WhatsApp, phones, email, Instagram, Facebook, area, and a message form |

`sitemap.xml`, `robots.txt` and `manifest.webmanifest` are generated from the same data.

## Motion and interaction

Each effect has one job, works with mouse, touch and keyboard, and is switched off or made static when the visitor's device asks for reduced motion. Scrolling is never taken over.

| Effect | Where | Code |
|---|---|---|
| Liquid glass (frosted, with a light rim that follows the mouse) | Menu bar and phone menu, WhatsApp button, hero label, photo viewer buttons and captions, card quick look | `.liquid-glass` in `src/styles/globals.css`, `src/components/motion/GlassLight.jsx`; edge refraction for small pieces in Chrome and Edge: `GlassDefs.jsx` |
| Photos that crumble into sugar and drift away | Home hero, every 6.5 seconds, with a pause button | `src/components/Hero/DissolvePhotos.jsx` |
| Drag and throw | Home hero: the 1996 stamp and the small round photo spring back | `src/components/Hero/Hero.jsx` |
| Magnetic buttons | Home hero and the closing "Order on WhatsApp" (mouse only) | `src/components/motion/Magnetic.jsx` |
| Piping-bag interlude: a photo narrows like icing through a nozzle as you scroll | Home, after the introduction | `src/components/GenieInterlude/` |
| Turning cake stand: drag, swipe, arrows, dots, arrow keys | Home, "What we bake" | `src/components/CakeTypes/CakeCylinder.jsx` |
| Card flip: tap the drawing for the full description, details and order buttons; Escape turns it back | Shop and related cakes | `src/components/ProductCard/` |
| Cake book: drag or tap a page to turn it, or use the arrows and arrow keys | Our Story | `src/components/CakeBook/` |
| Sugar glass that cracks and falls; tap to set a new pane and break it again | 404 page | `src/components/SugarGlass/` |
| Warm-air ripple on the photo under the mouse | Gallery | `src/components/GalleryGrid/useRipple.js` |
| Headings that rise into place word by word, photos that unveil, gentle photo parallax | Section headings and photos across the site | `src/components/motion/MaskText.jsx`, `.img-reveal`, `ParallaxPhoto.jsx` |
| Seasonal snow, fireworks and erabadu petals, and the Christmas pop-up that breaks into snow (see below) | Every page, in season | `src/components/Seasonal/` |

### Seasons

The site greets each season by itself, every year, using the date in Sri Lanka:

| Dates | Greeting (first in the bar above the menu) | Effect |
|---|---|---|
| 1–31 December | Merry Christmas from Keiki Corner | Snow falling over the page. The mouse blows it aside |
| 1 January | Happy New Year (year) from Keiki Corner | A short fireworks show when the page opens; tapping an empty part of the page sets one off |
| 1–30 April | සුභ අලුත් අවුරුද්දක් වේවා! · இனிய புத்தாண்டு நல்வாழ்த்துக்கள்! and Happy Sinhala and Tamil New Year from Keiki Corner | Scarlet erabadu petals drifting down |

A small round button at the bottom left stops the snow or petals (the choice is remembered) or sets off more fireworks. Visitors who ask their device for reduced motion get the greeting without the movement.

During Christmas the Christmas advert (`public/images/seasonal/christmas-ad.webp`) also opens as a pop-up a moment after the first page loads, once per visit, until 31 December. Its "Order your Christmas cake" button, and the red ribbon on the picture, open WhatsApp with a Christmas cake message ready. Closing it with the cross, Escape or a tap outside breaks the picture into snow that drifts away; with reduced motion it simply closes. To change the picture, replace that file and update `popup` in `seasons.js` (its size, description, and where the ribbon sits). Any season can have a `popup`.

Two cakes are seasonal. The **Christmas cake** is listed from 1 to 31 December and the **Avurudu cake** from 1 to 30 April, every year. While they are listed, each one comes first in the shop's Cakes group with a "December only" or "April only" label, at the front of the "What we bake" stand on the home page, and first in the footer's list of cakes. The rest of the year they are left out of all three. Their pages stay up all year for anyone with a link, but out of season the order form is replaced by a note saying when the cake is back. To make another cake seasonal, give it a `season` in `products.js`.

Dates, greetings and button words are in `src/data/seasons.js`. To see a season on any day, add `?season=christmas`, `?season=new-year` or `?season=sinhala-tamil-new-year` to a page address (for example `http://localhost:3000/?season=new-year`), or `?season=off` for none. The pages themselves stay the same all year: the season is worked out in the visitor's browser, so nothing needs rebuilding when it changes.

## Where to change things

Everything the business might want to edit is in `src/data/`. Each file has comments at the top.

| File | Holds |
|---|---|
| `business.js` | Name, tagline, year, phone numbers, WhatsApp number, email, social links, address and map, opening hours, pickup and delivery, cake flavours offered in the order forms, advance-notice days, announcement bar messages |
| `products.js` | The cake types in the shop. `price`, `availableSizes` and `availableFlavours` are `null` until confirmed, and the site shows "Price on request" and free-text fields. A `season` (a season's id from `seasons.js`) lists a cake only during that season |
| `categories.js` | The groups the shop page is split into |
| `gallery.js` | The past orders shown in the gallery, each with its cake types and Instagram post |
| `testimonials.js` | Customer reviews. Empty, so the section is hidden. Add only real reviews with the customer's permission |
| `site-copy.js` | Headlines and text: hero, introduction, reasons, order steps, Our Story, custom-cake examples and FAQ |
| `navigation.js` | Menu links |
| `seasons.js` | Christmas, New Year and Sinhala and Tamil New Year: dates, greetings, effects and the Christmas pop-up |

Fields set to `null` are hidden on the site. For example, setting `ordering.noticeDays` or `hours.days` in `business.js` makes them appear; adding paragraphs to `story.founder` in `site-copy.js` adds a founder section to Our Story.

## The logo

The official logo is kept unchanged in `docs/brand/keiki-corner-logo-original.webp`. The website uses `public/images/keiki-corner-logo.png`, made from it by:

```
node scripts/brand-assets.mjs
```

The script only trims the empty margin and makes the plain background around the logo transparent, so it sits on the site's cream. It never redraws, recolours or stretches the artwork. It also rebuilds the browser icons (`src/app/icon.png`, `src/app/apple-icon.png`) and the social-share image (`public/images/og-keiki-corner.jpg`, the logo on cream).

To use a different logo file, run `node scripts/brand-assets.mjs path/to/logo.png`, then set `logo.width` and `logo.height` in `src/data/business.js` to the size it prints. The logo is made for light backgrounds; in the dark footer it sits on a cream card.

## Pictures

The site uses three kinds of picture, and keeps them apart so no one mistakes a stock photo for a Keiki Corner cake:

| Where | What | From |
|---|---|---|
| Gallery page only | Photos of real past orders | The Keiki Corner Instagram, cleaned (see below) |
| Home, Our Story, Custom Cakes, 404 | Baking and celebration photos: piping, mixing, flour, confetti. Never a finished cake | Free photos from [Unsplash](https://unsplash.com/license), listed in `scripts/prepare-stock-photos.mjs` with their photographers |
| Shop and cake-type pages, "What we bake" | A drawing of each cake type | `src/components/CakeArt/CakeArt.jsx`, named in each shop item's `art` |

The footer says the baking photos are from Unsplash and points to the gallery for the real cakes. The Custom Cakes photo, which sits next to a list of past orders, has its own note saying it is not one of our cakes.

To change a baking photo: download a free photo from Unsplash (not an Unsplash+ one), save it as `<id>.jpg` in a folder, add it to `STOCK` in `scripts/prepare-stock-photos.mjs` with alt text and credit, and run `node scripts/prepare-stock-photos.mjs <folder>`. It writes `public/images/stock/*.webp` and `src/data/stock-photos.js`. Use it with `<Photo id="your-id" sizes="…" />` (`src/components/Photo/Photo.jsx`).

### Gallery photos

The gallery photos came from the Keiki Corner Instagram. They carried a "Keiki Corner" script watermark and the old logo badge, which were removed before use; photos that could not be cleaned well were left out (see `docs/RESEARCH.md`). New photos should be clean originals, without a watermark or the old logo.

To add a gallery photo:

1. Put the photo in a folder with a descriptive filename, and add an alt-text line for it to the `ALT` map at the top of `scripts/prepare-images.mjs`.
2. Run `node scripts/prepare-images.mjs <folder>`. It writes `public/images/gallery/*.webp` and regenerates `src/data/photos.js`.
3. List the photo in `src/data/gallery.js` under its order, with the cake types it shows.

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
public/images/    logo, gallery photos, baking photos (stock/), social-share image
scripts/          logo, icon, gallery and baking photo preparation
docs/             research notes
```
