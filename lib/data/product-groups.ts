import { getProduct, type Product } from "./products";

export interface ProductGroup {
  /** Anchor id on /products, e.g. "earthing-electrodes" */
  id: string;
  label: string;
  /** One line, shown on the home page and product catalogue */
  blurb: string;
  slugs: string[];
}

export const productGroups: ProductGroup[] = [
  {
    id: "earthing-electrodes",
    label: "Earthing Electrodes",
    blurb: "Chemical earthing electrodes, copper bonded rods, and copper plates.",
    slugs: ["chemical-earthing-electrode", "copper-bonded-earth-rod", "copper-earthing-plate"],
  },
  {
    id: "compounds-accessories",
    label: "Compounds & Accessories",
    blurb: "Backfill compounds, pit covers, and test links for complete installations.",
    slugs: ["earthing-backfill-compound", "earthing-pit-chamber-cover", "gi-test-link"],
  },
  {
    id: "lightning-protection",
    label: "Lightning Protection",
    blurb: "ESE air terminals, conventional rods, and strike counters.",
    slugs: ["stormflash-15-ese-air-terminal", "stormflash-60-ese-air-terminal", "air-termination-rod", "lightning-flash-counter"],
  },
  {
    id: "conductors-bonding",
    label: "Conductors & Bonding",
    blurb: "Copper and G.I. earthing flats, busbars, aluminium conductors, and exothermic welding kits.",
    slugs: ["copper-gi-earthing-strips", "copper-earthing-busbar", "aluminium-earth-conductor", "exothermic-welding-kit"],
  },
];

/** The products in a group, in catalogue order, skipping any slug without data. */
export function getGroupProducts(group: ProductGroup): Product[] {
  return group.slugs.map(getProduct).filter((p): p is Product => Boolean(p));
}

export function getGroupForProduct(slug: string): ProductGroup | undefined {
  return productGroups.find((g) => g.slugs.includes(slug));
}
