# Shaikh's Place: concept preview site (v3, fix round)

A free one-page concept preview made by Dmitriy to show the owner of Shaikh's Place (signed "Shaikh's Donut Shoppe", 1503 Avenue U, Brooklyn) what their own website could look like. It is not the official site, it is not published, and search engines are told not to index it (`noindex` meta tag and `robots.txt`).

This version is GPT's v3 layout (winner of the blind A/B review, 2026-12-20) with pieces borrowed from Claude's v3 (still in git history): the dark donut case with steel trays and colored name tags, the cleanly cut-out donut images, "Fill it for me", the grouped order summary, the "Shaikh's Donut Shoppe" name and the three orange sign pills.

## Facts used
Only these: name, the sign's wording ("Shaikh's Donut Shoppe" with "Coffee", "48 Varieties" and "Muffins" pills), bakery category, address, phone (718) 375-2572, open 24 hours every day, Google rating 4.0 from 672 reviews, map location, and the Facebook page link. Bagels are not on the sign and are not promoted.

## Placeholders the owner must fill
- All photos are stock placeholders (labeled on the page). Swap in the shop's own photos.
- Donut case names and photos (example selection, one disclosure covers the whole case).
- Coffee menu and prices, muffin flavors, review highlight.

## Credits
Photos (Unsplash License, labeled "Placeholder photo" on the page; none show the real shop):
- Assorted donuts (hero and the eight case cutouts): Rod Long, https://unsplash.com/photos/assorted-flavor-donuts-6SMF42-JTAc
- Glazed, powdered and sprinkled donuts (menu photo, two cutouts): Alvaro Montoro, https://unsplash.com/photos/an-appetizing-selection-of-glazed-powdered-and-sprinkled-donuts-e0nzBpPkj2I
- Neon OPEN sign at night (mood only): Moritz Karst, https://unsplash.com/photos/a-restaurant-with-a-neon-open-sign-in-the-window-7xbJwAEYGW0

Libraries from jsDelivr (desktop motion only): GSAP 3 + ScrollTrigger, Lenis 1. Fonts: Fraunces and DM Sans via jsDelivr (@fontsource).

## Preview locally
Run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Deploy on GitHub Pages (later, only with the owner's OK)
Before going live: remove the concept-preview banner and footer line, remove the `noindex` meta tag, change `robots.txt` to allow crawling, and add a canonical URL.

## Files
`index.html`, `styles.css`, `main.js`, `robots.txt`, `assets/` (hero JPGs), `assets/photos/` (WebP photos), `assets/donuts/` (WebP cutouts with transparency). No build step.
