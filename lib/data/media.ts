/**
 * Every photo slot on the Home and Services pages, in one place.
 * `ready: false` renders a tonal placeholder. To swap in a real photo, put the file at `src`
 * (under /public) and set `ready: true`. The shot list is in IMAGES_NEEDED.md.
 */
export type Media = { src: string; alt: string; ready: boolean }

export const media = {
  hero: { src: "/img/bg1.png", alt: "", ready: true },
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
    // Interim crop of bg.png; a product shot is requested in IMAGES_NEEDED.md
    src: "/img/earth-pit-chamber.jpg",
    alt: "Concrete earth pit inspection chamber with a copper terminal and green earth lead",
    ready: true,
  },
  conductors: {
    // Interim crop of bg.png; a product shot is requested in IMAGES_NEEDED.md
    src: "/img/copper-conductors.jpg",
    alt: "Copper conductors clamped across a factory roof",
    ready: true,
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
