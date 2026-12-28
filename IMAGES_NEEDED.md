# Images needed

Every photo slot (Home and `/services`) is listed in `lib/data/media.ts`. Slots marked `ready: false` currently show a flat
dark placeholder. To swap one in:

1. Save the photo at the path below (under `/public`).
2. Set `ready: true` for that slot in `lib/data/media.ts`.

Shoot in natural light, no text or watermarks in frame, at least 2000 px on the long edge. JPG, under ~600 KB
after export (Next.js resizes per device). Text sits over the **bottom** of the product cards and the **left** of the hero, so keep the subject clear of those areas.

## Missing (placeholder showing now)

| Slot | File | Aspect | What to shoot |
|---|---|---|---|
| Services: 01 Soil Resistivity Testing (Home showcase and `/services` row 01) | `/public/images/services/soil-resistivity-testing.jpg` | 4:3 (also cropped 16:10) | Engineer on site with a four-pin earth tester, spikes in a line across open ground. |
| `/services` row 03: Supply & Installation | `/public/images/services/supply-installation.jpg` | 16:10 | Crew lowering an Ash® chemical earthing electrode into a freshly bored pit, with backfill compound slurry being mixed beside it. Show the bore, the electrode and the BFC bags. |
| Services: 02 Earthing System Design | `/public/images/services/earthing-design.jpg` | 4:3 | Pit layout drawing on a site plan, or an engineer marking pit locations on site. |
| Services: 05 Testing, Commissioning & AMC | `/public/images/services/earth-resistance-testing.jpg` | 4:3 | An open chamber cover, test link removed, earth tester leads clipped on. |

## Upgrades (real photo in place, better shot wanted)

| Slot | Current | Suggested file | Aspect | What to shoot |
|---|---|---|---|---|
| Home hero background | `/img/bg.png` (rooftop ESE) | `/public/images/home/hero.jpg` | 16:9, wide | A dramatic, darker shot: an Ash® Stormflash terminal against a monsoon sky, or a crew at an earth pit at dusk. The page darkens it, so moody beats bright. |
| Product card: Earthing Electrodes, Home services showcase: 03 Installation | `/img/hero-image.png` | `/public/images/products/chemical-electrodes.jpg` | 3:4 portrait | Ash G.I. and copper chemical earthing electrodes standing in a row. |
| Product card: Lightning Protection, Services: 04 (Home and `/services`), Ash® Stormflash section | `/img/bg.png` | `/public/images/products/stormflash-rooftop.jpg` | 3:4 and 4:3 crops | Ash® Stormflash ESE terminal on a mast, down conductor visible. |
| Product card: Compounds & Accessories | `/img/earth-pit-chamber.jpg` (small crop of the rooftop photo) | `/public/images/products/backfill-compound.jpg` | 3:4 portrait | Ash backfill compound bags (logo visible) stacked with a pit chamber cover and a G.I. test link in front. Factory floor or plain concrete. |
| Product card: Conductors & Bonding | `/img/copper-conductors.jpg` (small crop of the rooftop photo) | `/public/images/products/busbar-exothermic-kit.jpg` | 3:4 portrait | Copper earthing busbar with lugs, next to an exothermic welding mould and powder cartridges. Close, shallow depth of field. |

For an upgrade, change both `src` and keep `ready: true`.

## Product catalogue (`/products` and `/products/[slug]`)

Photos are mapped per product in `lib/data/product-images.ts` (slug → `src`, `alt`). Products without an entry show the
model code on a plain `#F5F4F1` panel. The current ESE and electrode photos are recycled site imagery, not product shots.
Replace any AI-generated or placeholder visual with a real photograph of the actual product:

| Product (slug) | Current | Suggested file | Aspect | What to shoot |
|---|---|---|---|---|
| Ash® Stormflash 15 / 60 (`stormflash-15-ese-air-terminal`, `stormflash-60-ese-air-terminal`) | `/img/bg.png` (rooftop scene) | `/public/images/products/stormflash-15.jpg`, `stormflash-60.jpg` | 4:3 | The 304L stainless steel ESE terminal itself, studio or plain backdrop, model marking legible. |
| Ash® Lightning Flash Counter (`lightning-flash-counter`) | Code panel | `/public/images/products/flash-counter.jpg` | 4:3 | The IP 65 Flashcount enclosure, 6-digit display readable, ideally clamped on a down conductor. |
| Ash® Backfill Compound (`earthing-backfill-compound`) | Code panel | `/public/images/products/bfc-bag.jpg` | 4:3 | The yellow Ash® B-F-C bag, logo and pack weight visible. |
| Ash® Copper & G.I. Earthing Strips (`copper-gi-earthing-strips`) | Code panel | `/public/images/products/cu-gi-strips.jpg` | 4:3 | Copper flats and hot-dip galvanized G.I. strips side by side, cut ends visible. |
| Ash® Chemical Earthing Electrode (`chemical-earthing-electrode`) | `/img/hero-image.png` | `/public/images/products/chemical-electrodes.jpg` | 4:3 | G.I. and copper electrodes in a row, Ash® hologram visible on one. |
| All other products | Code panel | `/public/images/products/<slug>.jpg` | 4:3 | The product on a plain backdrop. |

## Client logos (`/clients` roster and Home trust strip)

The originals in `/public/logo` are light artwork on large square transparent canvases. The site now uses
copies with the padding trimmed (`/public/logo/trimmed`, 600 px max) so every mark sizes to its artwork.
Logos are shown monochrome (inverted, greyscale) on light tiles at about 40 px tall. Ideally replace each with
a **single-colour SVG**; drop it in `/public/logo/trimmed/` with the same name and update the path in `lib/site.ts`.

| Client | Current file | Issue | What to provide |
|---|---|---|---|
| Indian Army | `trimmed/indian-army.png` | Detailed crest; reads faintly at 40 px | Simplified single-colour emblem or official wordmark that reads at 40 px |
| Indian Air Force | `trimmed/indian-air-force.png` | Detailed crest; reads faintly at 40 px | Simplified single-colour emblem or wordmark |
| Indian Railways | `trimmed/indian-railways.png` | Detailed seal with fine text; reads faintly at 40 px (also in the Home strip) | Simplified single-colour seal or wordmark |
| Hero | `trimmed/hero.png` | Artwork reads "HERO HONDA", the pre-2011 brand | Confirm which brand the supply was made under; if after 2011, the current Hero MotoCorp mark |
| All others | `trimmed/*.png` | Usable, but raster | Single-colour SVG for crisper rendering |

A logo on a white background (JPG or non-transparent PNG) also works: tiles multiply-blend the image, so the white
melts into the card instead of showing as a box.

## About page

| Slot | Current | Suggested file | Aspect | What to shoot |
|---|---|---|---|---|
| `/about` "Our Origin & Capability" image | `/img/hero-image.png` (recycled electrode photo) | `/public/images/about/manufacturing-facility.jpg` | 5:6 portrait (also cropped 4:3 on mobile) | The Ghaziabad manufacturing or testing floor: electrodes being filled or finished, BFC bagging, or an impulse/resistance test bench, with people at work. Swap the `src` in `app/about/page.tsx`. |
