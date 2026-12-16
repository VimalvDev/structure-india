/**
 * Every photo slot on the Home and Services pages, in one place.
 * `ready: false` renders a tonal placeholder. To swap in a real photo, put the file at `src`
 * (under /public) and set `ready: true`. The shot list is in IMAGES_NEEDED.md.
 */
export type Media = { src: string; alt: string; ready: boolean }

export const media = {
  hero: { src: "/img/bg.png", alt: "", ready: true },
  electrodes: {
    src: "/img/hero-image.png",
    alt: "Ash copper and G.I. chemical earthing electrodes at an industrial site",
    ready: true,
  },
  lightning: {
    src: "/img/bg.png",
    alt: "Ash® Stormflash ESE air terminal on a factory roof with copper down conductors",
    ready: true,
  },
  compounds: {
    src: "/images/products/backfill-compound.jpg",
    alt: "Ash backfill compound bags with a pit chamber cover and G.I. test link",
    ready: false,
  },
  conductors: {
    src: "/images/products/busbar-exothermic-kit.jpg",
    alt: "Copper earthing busbar and an exothermic welding kit",
    ready: false,
  },
  soilTesting: {
    src: "/images/services/soil-resistivity-testing.jpg",
    alt: "Engineer taking a Wenner four-pin soil resistivity reading on site",
    ready: false,
  },
  design: {
    src: "/images/services/earthing-design.jpg",
    alt: "Earth pit layout drawing marked up on a site plan",
    ready: false,
  },
  installation: {
    src: "/images/services/supply-installation.jpg",
    alt: "Crew lowering an Ash® chemical earthing electrode into a bored pit while backfill compound slurry is mixed",
    ready: false,
  },
  amc: {
    src: "/images/services/earth-resistance-testing.jpg",
    alt: "Earth resistance test at an open chamber with the test link removed",
    ready: false,
  },
} satisfies Record<string, Media>
