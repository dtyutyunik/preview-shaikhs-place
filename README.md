# Shaikh's Place: concept preview site

A free one-page concept preview made by Dmitriy to show the owner of Shaikh's Place (bakery, 1503 Avenue U, Brooklyn) what their own website could look like. It is not the official site, it is not published, and search engines are told not to index it (`noindex` meta tag and `robots.txt`).

## Facts used
Only these: name, "bakery" category, address, phone (718) 375-2572, open 24 hours every day (Google Maps, 2026-12-20), Google rating 4.0 from 672 reviews, map location, and the Facebook page link. Nothing else is claimed.

## Creative pieces (v2)
- **Build your order (signature piece).** An illustrated example order, drawn in SVG, that stacks layer by layer: bottom half, spread, fillings, sesame top. A small toggle switches to a glazed donut example (ring, fry, glaze, sprinkles). On desktop each layer drops in as you scroll past its step; on phones it is a simple tap-through (Back / Next layer). It is an **illustration and an example only**, labeled "Example order. Your real top seller goes here." We do not know the shop's menu: the owner picks the real top seller and what goes in it. With JavaScript off or reduced motion on, the full stack shows still.
- **Number odometer** on the 4.0 rating and 672 review count: the digits roll up once when they come into view.
- **Checkmark draw** when the example order is complete.
- **Pastry trail** in the hero: small illustrated pastries follow the mouse on desktop only (off on touch screens and with reduced motion).

## Placeholders the owner must fill
Every dashed box labeled "Placeholder" needs real information from the owner:
- Fresh today strip: today's specials (the items shown are labeled examples).
- Menu and prices (all items and $0.00 prices are examples).
- "Order ahead for pickup" and "Preorder online" buttons: connect to Square, Toast or their order app.
- Preorder section: dozen prices, platter sizes and per-person prices, custom orders, and which of these they offer.
- Three review cards: the owner's chosen Google reviews (quoted only with their OK).
- Instagram strip: their posts once the account exists.
- Shop photo.
- Build your order: the real top seller and its layers (the bagel and donut are examples).

To drop in photos without editing HTML, call `hallmarkSlots({ shopfront: "photos/shop.jpg", "ig-1": "photos/ig1.jpg" })` from a script tag.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Deploy on GitHub Pages (later, only with the owner's OK)
Push this folder to a GitHub repo, then Settings > Pages > Deploy from branch > `main` / root. Before going live: remove the concept-preview banner and footer line, remove the `noindex` meta tag, change `robots.txt` to allow crawling, and add a canonical URL.

## Files
`index.html`, `styles.css` (page styles), `tokens.css` (colors, fonts, spacing), `base.css` (shared base rules), `main.js` (today's row, open badge, live clock), `robots.txt`. No build step.
