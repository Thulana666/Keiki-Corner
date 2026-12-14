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

---

## 2. Needs confirmation from the business

These are shown on the site only where marked, or are held as `null` in the data files.

1. **Whether 070 153 9807 is also on WhatsApp.** The site uses 072 484 0509, which the badge shows with a WhatsApp icon. Change `whatsappNumber` in `src/data/business.js` if needed.
2. **The new official logo file.** No logo file was found in the project folder or the usual Downloads/Desktop/Pictures folders. The site shows the logo from `public/images/keiki-corner-logo.png`; it currently holds the brand's existing Facebook profile badge as a stand-in. Replace that file with the new logo (same filename) and update the width/height in `src/data/business.js`.
3. **History before the social accounts.** "Since 1996" is verified (brand badge), but nothing else about the early years is published, so the Our Story page does not invent a founder story. When the business writes one, add it to `story.founder` in `src/data/site-copy.js`; the "In Dulhari's words" section appears automatically.
4. **Prices.** None are published. All `price` fields are `null`; the site says "Price on request".
5. **Sizes and weights.** None are published. All `availableSizes` are `null`; customers state their size in the WhatsApp message.
6. **Flavours.** Only flavours named in captions are used per product (ribbon cake, chocolate cake, butter cake). The bio also lists red velvet, cheesecake and eggless cakes, but there are no photos or details of these.
7. **Delivery.** Not stated anywhere. Facebook lists Colombo, Kelanimulla, Makola, Kelaniya and Kadawata as areas, but does not say whether these are delivery or pickup areas. The site shows them as "Areas listed on our Facebook page" and asks the customer to confirm pickup or delivery for their address.
8. **Advance-order notice.** Not stated. `ordering.noticeDays` in `src/data/business.js` is `null`; the site asks customers to message early but gives no number. Set a number to show it on the home page.
9. **Business hours.** Facebook shows "Always open", which is likely a page setting. `hours` is `null` and no hours are shown.
10. **Street address.** None published, so there is no map pin. Only the area (Kelaniya) is shown.
11. **Testimonials.** None found (0 Facebook reviews, a handful of Instagram comments with no review text visible logged out). The testimonials section is hidden while `src/data/testimonials.js` is empty.
12. **Wedding cakes.** The bio lists "Wedding cake pieces" only. No wedding cake photos were found, so there is no wedding category.
13. **Promotions / seasonal offers.** None found. The announcement bar shows ordering information only.
14. **Products listed in the bio but not photographed:** eggless cakes, red velvet, cheesecakes, wedding cake pieces, puddings, eclairs, donuts. They are listed as an "Also made to order" text list, not as shop products, because there are no photos or descriptions.

---

## 3. Copy that is proposed marketing text (not a business claim)

- Hero headline: "Every celebration deserves something sweet."
- Hero supporting line: "Thoughtfully crafted cakes, made to make your special moments even sweeter."
- "Celebrating life's sweetest moments since 1996."

These came from the project brief and can be edited in `src/data/site-copy.js`.

Page headings and short intros on the inner pages (for example "Bring the idea. We'll bake it." and "Talk to us about your cake.") were written for the site. They describe only the verified facts above, and the Custom Cakes FAQ answers only what the business has published; unknowns point the customer to WhatsApp.
