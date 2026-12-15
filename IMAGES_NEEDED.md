# Images needed

Every photo slot is listed in `lib/data/media.ts`. Slots marked `ready: false` currently show a dark
tonal placeholder with the file name in the corner. To swap one in:

1. Save the photo at the path below (under `/public`).
2. Set `ready: true` for that slot in `lib/data/media.ts`.

Shoot in natural light, no text or watermarks in frame, at least 2000 px on the long edge. JPG, under ~600 KB
after export (Next.js resizes per device). Text sits over the **bottom** of the product cards and the **left** of the hero, so keep the subject clear of those areas.

## Missing (placeholder showing now)

| Slot | File | Aspect | What to shoot |
|---|---|---|---|
| Product card: Compounds & Accessories | `/public/images/products/backfill-compound.jpg` | 3:4 portrait | Ash backfill compound bags (logo visible) stacked with a pit chamber cover and a G.I. test link in front. Factory floor or plain concrete. |
| Product card: Conductors & Bonding | `/public/images/products/busbar-exothermic-kit.jpg` | 3:4 portrait | Copper earthing busbar with lugs, next to an exothermic welding mould and powder cartridges. Close, shallow depth of field. |
| Services: 01 Soil Resistivity Testing | `/public/images/services/soil-resistivity-testing.jpg` | 4:3 | Engineer on site with a four-pin earth tester, spikes in a line across open ground. |
| Services: 02 Earthing System Design | `/public/images/services/earthing-design.jpg` | 4:3 | Pit layout drawing on a site plan, or an engineer marking pit locations on site. |
| Services: 05 Testing, Commissioning & AMC | `/public/images/services/earth-resistance-testing.jpg` | 4:3 | An open chamber cover, test link removed, earth tester leads clipped on. |

## Upgrades (real photo in place, better shot wanted)

| Slot | Current | Suggested file | Aspect | What to shoot |
|---|---|---|---|---|
| Home hero background | `/img/bg.png` (rooftop ESE) | `/public/images/home/hero.jpg` | 16:9, wide | A dramatic, darker shot: a Stormflash terminal against a monsoon sky, or a crew at an earth pit at dusk. The page darkens it, so moody beats bright. |
| Product card: Earthing Electrodes, Services: 03 Installation | `/img/hero-image.png` | `/public/images/products/gel-electrodes.jpg` | 3:4 portrait | Ash G.I. and copper gel electrodes standing in a row. |
| Product card: Lightning Protection, Services: 04, Stormflash card | `/img/bg.png` | `/public/images/products/stormflash-rooftop.jpg` | 3:4 and 4:3 crops | Stormflash ESE terminal on a mast, down conductor visible. |

For an upgrade, change both `src` and keep `ready: true`.
