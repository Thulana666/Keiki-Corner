# Keiki Corner: brand research

Research date: 14 December 2026
Sources: the public Instagram profile [@keiki_corner](https://www.instagram.com/keiki_corner/) and the public Facebook page [Keiki corner](https://www.facebook.com/keikicornerbydulhari). Both were viewed logged out, so only the most recent 12 Instagram posts (of 113) and a small number of Facebook posts could be read.

Everything on the website comes either from the **Verified** list below or from `src/data/*.js`, where unverified values are `null` or flagged.

---

## 1. Verified (stated publicly by the business)

| Item | Value | Source |
|---|---|---|
| Brand name | Keiki Corner | Instagram, Facebook |
| Tagline | "Cake delights with taste of heaven" | Every Instagram caption, Facebook page name |
| Established | "SINCE 1996" is printed on the brand badge | Profile badge |
| Owner / baker | Dulhari Weerasinghe (Instagram display name: "By Dulhari Weerasinghe") | Instagram profile, Facebook URL `keikicornerbydulhari` |
| Phone 1 | 072 484 0509 | Instagram bio and captions |
| Phone 2 | 070 153 9807 | Instagram captions, Facebook page |
| WhatsApp | 072 484 0509 is printed next to WhatsApp and phone icons on the brand badge. Captions also say: "Dm/ Call/ Whatsapp to order or inquire yours 0724840509/0701539807" | Profile badge (Instagram/Facebook profile picture), captions |
| Email | dulhari.weerasinghe@gmail.com | Facebook page intro |
| Facebook | https://www.facebook.com/keikicornerbydulhari | Instagram bio link (redirects here) |
| Areas listed on Facebook | Colombo, Kelanimulla, Makola, Kelaniya, Kadawata (Sri Lanka) | Facebook page intro |
| Home area | Kelaniya, Sri Lanka (every post is tagged #kelaniya #srilanka) | Instagram hashtags |
| Type of business | Home bakery (#homebakery #homemade #homebakedwithlove #freshlybaked) | Instagram hashtags |
| Facebook description | "Keiki Corner serves ready-to-eat slices of heaven, baked just right! We offer you a wide range of scrumptious sweet delights. You can customize your orders just as you wish for all occasions" | Facebook page intro |
| Product range (bio) | Customized cakes, Cup cakes, Eggless Cakes, Red Velvet cakes, Cheesecakes, Wedding cake pieces, Puddings, Eclairs, Donuts | Instagram bio |
| Ordering method | DM, call or WhatsApp | Every Instagram caption |
| Facebook reviews | "Not yet rated (0 reviews)" | Facebook page |

### Products seen in posts (descriptions are the business's own captions)

| Website name (descriptive, see note) | Caption heading | Caption description | Date | Photos |
|---|---|---|---|---|
| Sugar Pearl Birthday Cake | Birthday Cake (21st) | Freshly baked ribbon cake sandwiched with butter icing, covered with butter icing. Decorated with edible sugar balls. | 3 Aug 2024 | 1 |
| Handmade Flower Anniversary Cake | Anniversary Cake (50th) | Freshly baked ribbon cake sandwiched with butter icing, covered with butter icing. Decorated with edible hand made flowers. | 17 Jul 2024 | 2 |
| Chocolate Celebration Cake | Birthday Cake | Freshly baked chocolate cake sandwiched with chocolate icing, covered with butter icing. | 10 Jul 2024 | 2 |
| Chocolate Drip Cake with Cupcakes | Customized birthday cake with cup cakes (sweet 17) | Chocolate cake topped with dripping and decorated with fresh flower. | 10 Feb 2024 | 2 |
| Fondant Butter Cake with Edible Toppers | Birthday Cake (second birthday) | Freshly baked butter cake sandwiched with butter icing, covered with fondant icing, decorated with hand made edible toppers. | 13 Jul 2023 | 3 |
| Rainbow Fondant Birthday Cake | Birthday Cake (second birthday) | Freshly baked ribbon cake sandwiched with butter icing, covered with fondant icing, decorated with hand made edible toppers. | 13 May 2023 | 4 |
| Teddy Bear Fondant Cake | Birthday Cake | Freshly baked ribbon cake sandwiched with butter icing, covered with fondant icing, decorated with hand made edible toppers. | 26 Oct 2022 | 4 |
| Butter Icing Cupcakes with Edible Roses | Cup Cakes | Cup cakes topped with butter icing and decorated with edible roses. | 28 Aug 2022 | 5 |
| Brownies Treat Box | Brownies Treat Box | "Surprise your loved ones with a special treat... Enjoy hot delicious chocolate brownie box with your loving ones" (tagged #nuts #gift) | 28 Aug 2022 | 6 (two posts) |
| Photo Print Birthday Cake | Birthday cake (13th) | Freshly baked butter cake topped with butter icing, decorated with images. | 28 Aug 2022 | 3 |
| Fondant Bow & Teddy Cake | Birthday Cake (1st birthday) | Freshly baked ribbon cake sandwiched with butter icing, covered with fondant icing. Decorated with fondant bow, sugar balls & teddy. | 17 May 2025 (Facebook) | 1 |

**Note on product names:** the business names nearly every post simply "Birthday Cake". To keep the shop browsable, the website gives each one a short descriptive name built only from words in its caption (for example "ribbon cake … edible sugar balls" becomes "Sugar Pearl Birthday Cake"). No new flavours, fillings or features were added. Rename them in `src/data/products.js` if the business prefers other names.

### Visual style seen in the photos

- Cakes are photographed on a table or cake board, often with a "Keiki Corner" script watermark.
- Recurring finishes: butter-icing piping, fondant covering, handmade fondant toppers, edible flowers and sugar balls, chocolate drip with fresh flowers.
- Recurring colours: pastel pink, cream, chocolate brown, purple and rainbow (children's cakes).
- Many posts are carousels showing the same cake from several angles.

### Confirmed by the owner (December 2026)

Given directly by the business for the website, in addition to the public pages above.

| Item | Value | How the site uses it |
|---|---|---|
| Logo | The official logo: chef's hat and cake slice, "Keiki Corner" script, "Cake delights with taste of heaven", "Since 1996" | Used as supplied (original in `docs/brand/`); only the margin is trimmed and the plain background made transparent |
| Address | No. 37, Weerasinghe Mawatha, Waragoda, Kelaniya | Contact page, footer, home page, structured data |
| Map | [Google Maps listing](https://maps.app.goo.gl/iUTpH5LxBoyArnfUA) ("Keiki Corner, 37, Weerasinghe Mawatha, Waragoda Rd, Kelaniya 11300"; the postcode 11300 comes from this listing) | Embedded map and "Open in Google Maps" link on the Contact page |
| Opening hours | 9.00 a.m. – 6.00 p.m. (days not given) | Shown as times only |
| Prices, sizes and flavours | Customisable | Prices stay "Price on request"; the page explains that the price follows the size, flavour and design |
| Pickup and delivery | Mainly pickup; delivery to some nearby places by request | Order forms ask "Pickup or delivery"; delivery asks for the area and is confirmed on WhatsApp |
| Cakes | Chocolate cake, butter cake, ribbon cake, wedding cake, wedding structures, bento cakes, brownies "and any kind of cakes" | Chocolate, butter and ribbon cake are the flavour choices in the forms; wedding cakes, wedding structures and bento cakes are added to "Also made to order" |
| Ordering area | "around Colombo" (given in answer to "how far ahead to order") | Read as the area served, which matches the areas on Facebook. Advance notice is still open (see below) |

---

## 2. Needs confirmation from the business

These are shown on the site only where marked, or are held as `null` in the data files.

1. **Whether 070 153 9807 is also on WhatsApp.** The site uses 072 484 0509, which the badge shows with a WhatsApp icon. Change `whatsappNumber` in `src/data/business.js` if needed.
2. **How far ahead to order.** The answer given was "around Colombo", which reads as the area rather than a number of days. `ordering.noticeDays` stays `null`; the site asks customers to message early with their date. Set a number to show it.
3. **Which days the 9.00 a.m. – 6.00 p.m. hours apply to.** Set `hours.days` (for example 'Monday to Saturday') in `src/data/business.js` to show them, and add `hours.dayOfWeek` (for example `['Monday', 'Tuesday', …]`) to publish them in Google search results.
4. **Which places delivery covers.** Delivery is "to some nearby places by request", so the site asks for the customer's area and confirms on WhatsApp. No delivery list or fee is shown.
5. **History before the social accounts.** "Since 1996" is verified (brand badge), but nothing else about the early years is published, so the Our Story page does not invent a founder story. When the business writes one, add it to `story.founder` in `src/data/site-copy.js`.
6. **Prices and standard sizes.** Customisable, so none are listed. If the business wants starting prices or standard sizes shown, add them to `price` and `availableSizes` in `src/data/products.js`.
7. **Testimonials.** None found (0 Facebook reviews, a handful of Instagram comments with no review text visible logged out). The testimonials section is hidden while `src/data/testimonials.js` is empty.
8. **Photos of wedding cakes, wedding structures and bento cakes.** These are confirmed products but there are no photos yet, so they are listed as text under "Also made to order", not as shop items. Add photos to give them shop pages.
9. **Promotions / seasonal offers.** None found. The announcement bar shows ordering information only.

---

## 3. Copy that is proposed marketing text (not a business claim)

- Hero headline: "Every celebration deserves something sweet."
- Hero supporting line: "Thoughtfully crafted cakes, made to make your special moments even sweeter."
- "Celebrating life's sweetest moments since 1996."

These came from the project brief and can be edited in `src/data/site-copy.js`.

Page headings and short intros on the inner pages (for example "Bring the idea. We'll bake it." and "Talk to us about your cake.") were written for the site. They describe only the verified facts above, and the Custom Cakes FAQ answers only what the business has published; unknowns point the customer to WhatsApp.
