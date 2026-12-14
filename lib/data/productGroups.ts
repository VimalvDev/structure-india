export interface ProductGroup {
  id: string; // Used for anchor linking, e.g., "earthing-electrodes"
  label: string;
  icon: string; // lucide-react icon name
  blurb: string; // one line, shown in the nav mega-menu
  slugs: string[];
}

export const productGroups: ProductGroup[] = [
  {
    id: "earthing-electrodes",
    label: "Earthing Electrodes",
    icon: "Zap",
    blurb: "Gel electrodes, copper bonded rods, plates, and Faraday cage solutions.",
    slugs: ["gel-earthing-electrode", "copper-bonded-earth-rod", "faraday-cage-octopus-earthing", "copper-earthing-plate"]
  },
  {
    id: "compounds-accessories",
    label: "Compounds & Accessories",
    icon: "FlaskConical",
    blurb: "Backfill compounds, pit covers, and test links for complete installations.",
    slugs: ["earthing-backfill-compound", "earthing-pit-chamber-cover", "gi-test-link"]
  },
  {
    id: "lightning-protection",
    label: "Lightning Protection",
    icon: "CloudLightning",
    blurb: "ESE air terminals, conventional rods, and strike counters.",
    slugs: ["stormflash-15-ese-air-terminal", "stormflash-60-ese-air-terminal", "air-termination-rod", "lightning-flash-counter"]
  },
  {
    id: "conductors-bonding",
    label: "Conductors & Bonding",
    icon: "Cable",
    blurb: "Busbars, aluminium conductors, and exothermic welding kits.",
    slugs: ["copper-earthing-busbar", "aluminium-earth-conductor", "exothermic-welding-kit"]
  }
];
