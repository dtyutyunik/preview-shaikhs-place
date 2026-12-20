# Shaikh's Place: concept preview site (v3)

A free one-page concept preview made by Dmitriy to show the owner of Shaikh's Place (signed "Shaikh's Donut Shoppe", 1503 Avenue U, Brooklyn) what their own website could look like. It is not the official site, it is not published, and search engines are told not to index it (`noindex` meta tag and `robots.txt`).

## Facts used
Only these: name, the sign's wording ("Shaikh's Donut Shoppe" with "Coffee", "48 Varieties" and "Muffins" pills), bakery category, address, phone (718) 375-2572, open 24 hours every day, Google rating 4.0 from 672 reviews, map location, and the Facebook page link. Nothing else is claimed.

## Design (v3)
- **The storefront as the layout.** The header is the cream sign with heavy retro lettering and the three orange pills. Under it hangs a red-and-white scalloped awning (pure CSS). The hero photo sits in a dark shop-window frame with a neon "OPEN 24/7" sign that flickers.
- **Fonts:** Caprasimo (Cooper-style sign lettering), Instrument Sans (body), Tilt Neon (neon tubes only).
- **Palette:** sign cream `#F3E9D2`, ink `#1A1A1A`, awning red `#D8432E` / `#AD2D20`, pill orange `#E0662F`, chocolate `#3A2216`, frosting pink `#F4A7B9` and blue `#3FA9E0`.
- **Pick a dozen (signature piece).** A dark donut case with eight photo cutouts on steel trays, each with a colored price-card style name tag. Tap a donut and it flies into a 12-slot box. Tap a donut in the box to put it back. "Fill it for me" and "Empty box" helpers. When the box is full it shows the order as a sentence to read out on the phone, plus "Call to order". Labeled "Example box, ask what's in the case today." The names describe what the photos show; they are not the shop's menu.
- **Marquee band** of the sign's words with spinning donut cutouts; it speeds up with scroll velocity.
- **24-hour neon dial** in the night section, with the current Brooklyn hour marked.
- Motion: the hero load moment is pure CSS (so the hero never waits on a CDN). GSAP + ScrollTrigger add photo parallax and a few reveals; Lenis smooth scroll runs on desktop only. Everything is off with `prefers-reduced-motion`. The box game works without any library (Web Animations API).
- No 3D. The staged GLB donuts are low-poly toys and looked like plastic next to real food photos, so they were left out.

## Placeholders the owner must fill
- All photos are stock placeholders (labeled on the page). Swap in the shop's own photos.
- Donut case names and photos (example selection).
- Coffee menu and prices, muffin flavors, the rest of the menu board and prices.
- Which large orders they take.
- Payment note: an in-store "CASH ONLY" sign was seen in public photos; confirm before adding it.

## Credits
Photos (Unsplash License, labeled "Placeholder photo" on the page; none show the real shop):
- Assorted donuts (hero and the eight case cutouts): Rod Long, https://unsplash.com/photos/assorted-flavor-donuts-6SMF42-JTAc
- Glazed, powdered and sprinkled donuts (box section, two cutouts): Alvaro Montoro, https://unsplash.com/photos/an-appetizing-selection-of-glazed-powdered-and-sprinkled-donuts-e0nzBpPkj2I
- Donut display case (top trays only, cropped above the price labels): Phillip Flores, https://unsplash.com/photos/assorted-donuts-displayed-in-a-bakery-case-3OZSvjQWhZk
- Donuts with sprinkles on pink: Renders BR, https://unsplash.com/photos/donuts-with-icing-and-colorful-sprinkles-aDHbOYF5flE
- Neon OPEN sign at night (mood only): Moritz Karst, https://unsplash.com/photos/a-restaurant-with-a-neon-open-sign-in-the-window-7xbJwAEYGW0
- Everything bagels: Claudio Schwarz, https://unsplash.com/photos/a-close-up-of-a-tray-of-bagels-KraOGexu_Y0

Libraries from jsDelivr: GSAP 3.12.7 + ScrollTrigger, Lenis 1.1.20. Fonts from Google Fonts.

## Preview locally
Run `python3 -m http.server 8000` in this folder and visit http://localhost:8000 (some images can fail to load from Python's server under headless Chrome; a real browser is fine).

## Deploy on GitHub Pages (later, only with the owner's OK)
Push this folder to a GitHub repo, then Settings > Pages > Deploy from branch > `main` / root. Before going live: remove the concept-preview banner and footer line, remove the `noindex` meta tag, change `robots.txt` to allow crawling, and add a canonical URL.

## Files
`index.html`, `styles.css`, `main.js`, `robots.txt`, `assets/photos/` (WebP photos), `assets/donuts/` (WebP cutouts with transparency). No build step. Total assets about 0.7 MB.
