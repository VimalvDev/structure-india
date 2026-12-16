export interface SpecTable {
  title?: string;
  columns: string[];
  rows: string[][];
  /** Row index to emphasise, e.g. the 5 m mast reference height on ESE radius tables */
  highlightRow?: number;
}

export interface Product {
  slug: string;
  name: string;
  /** Model / series code shown in mono, e.g. "ASH-19 / 39 / 50 / 60" */
  code: string;
  shortDescription: string;
  fullDescription: string;
  /** 3–4 headline figures for the catalogue card and the product header */
  keySpecs: { label: string; value: string }[];
  keyFeatures: string[];
  specTables: SpecTable[];
  installationNotes?: string[];
  certifications?: string[];
}

const RADIUS_COLUMNS = ["Mast height h (m)", "Level I", "Level II", "Level III", "Level IV"];

export const products: Product[] = [
  {
    slug: "chemical-earthing-electrode",
    name: "Ash® Chemical Earthing Electrode",
    code: "ASH-19 / 39 / 50 / 60",
    shortDescription:
      "Maintenance-free double-pipe electrode filled with conductive compound, in G.I. and copper models to IS 3043.",
    fullDescription:
      "The Ash® Chemical Earthing Electrode uses double-pipe protection technology: an outer ISI-marked pipe and an inner conductor (G.I. pipe or copper strip core), with the annulus filled with conductive crystalline compound (C.C.M.). The core is isolated from direct soil contact, eliminating the two principal failure modes of conventional earthing—corrosion of the conductor and drift in earth resistance across dry and monsoon cycles. G.I. models are hot-dip galvanized to 80–100 microns internally and externally.",
    keySpecs: [
      { label: "Lengths", value: "2000 / 3000 mm" },
      { label: "MOC", value: "G.I. · Copper" },
      { label: "Galvanizing", value: "80–100 µm (G.I.)" },
      { label: "Standard", value: "IS 3043" },
    ],
    keyFeatures: [
      "Double-pipe protection: outer ISI-marked pipe and inner conductor / strip core, filled with conductive crystalline compound (C.C.M.)",
      "Hot-dip galvanized to 80–100 microns, internal and external, on G.I. models",
      "Designed to IS 3043; maintenance-free and corrosion-isolated",
      "Stable earth resistance across dry and monsoon cycles with minimal seasonal fluctuation",
      "High fault-current dissipation for LT, HT and lightning arrester earthing",
      "Deployable as a grid (3 or more electrodes in an equilateral triangle) for large-area or sensitive installations",
      "Original electrodes carry the Ash® authentication hologram for on-site verification",
    ],
    specTables: [
      {
        title: "Technical specification",
        columns: [
          "Model code",
          "Length",
          "Outer dia (D2)",
          "Inner pipe / core",
          "Terminal (T1 & T2)",
          "MOC",
          "Surface area (approx.)",
          "Recommended application",
        ],
        rows: [
          ["Ash-19/2", "2000 mm", "46–50 mm", "22–25 mm pipe", "12 mm", "G.I.", "3,14,000 sq. mm", "LT installations"],
          ["Ash-19/3", "3000 mm", "46–50 mm", "22–25 mm pipe", "12 mm", "G.I.", "4,71,000 sq. mm", "LT installations"],
          ["Ash-39/2", "2000 mm", "76–80 mm", "37–40 mm pipe", "14 mm", "G.I.", "5,02,400 sq. mm", "HT & lightning arrester earthing"],
          ["Ash-39/3", "3000 mm", "76–80 mm", "37–40 mm pipe", "14 mm", "G.I.", "7,53,600 sq. mm", "HT & lightning arrester earthing"],
          ["Ash-50/2", "2000 mm", "47–50 mm", "40×3 mm Cu strip", "12 mm", "Copper", "3,14,000 sq. mm", "Pure copper earthing sites"],
          ["Ash-50/3", "3000 mm", "47–50 mm", "40×3 mm Cu strip", "12 mm", "Copper", "4,71,000 sq. mm", "Pure copper earthing sites"],
          ["Ash-60/2", "2000 mm", "60–63 mm", "50×3 mm Cu strip", "12 mm", "Copper", "3,95,640 sq. mm", "Heavy-duty copper earthing"],
          ["Ash-60/3", "3000 mm", "60–63 mm", "50×3 mm Cu strip", "12 mm", "Copper", "5,93,460 sq. mm", "Heavy-duty copper earthing"],
        ],
      },
    ],
    installationNotes: [
      "Bore a 6–8 inch diameter hole to the electrode length: 2 m or 3 m depth.",
      "Place the electrode vertically in the bore with the terminal at the top.",
      "Fill around the electrode with Ash® Backfill Compound mixed cleanly with water, pouring progressively as the bore is filled.",
      "Typically 2 bags of compound per standard pit; increase the quantity in rocky or high-resistivity strata.",
      "Connect the equipment earthing conductor to the terminal with a suitable copper joint.",
      "Finish with an inspection chamber cover and apply petroleum jelly to the exposed terminals.",
    ],
    certifications: ["IS 3043", "ISO 9001:2015 manufactured", "CE & RoHS compliant"],
  },
  {
    slug: "earthing-backfill-compound",
    name: "Ash® Earthing Backfill Compound (B-F-C)",
    code: "ASH B-F-C",
    shortDescription:
      "Non-soluble, moisture-retaining mineral backfill for chemical earthing pits; holds resistance stable through dry and monsoon cycles.",
    fullDescription:
      "Ash® Backfill Compound (B-F-C) is a hygroscopic, non-soluble, non-corrosive natural mineral backfill for chemical earthing pits. Mixed with water and packed around the electrode, it forms a conductive, moisture-retaining layer between the electrode and the surrounding soil, absorbing up to 20× its dry volume in water without leaching during monsoons—unlike salt or charcoal backfills, which wash out and drive resistance upward over time.",
    keySpecs: [
      { label: "Water uptake", value: "Up to 20× dry volume" },
      { label: "Packaging", value: "10 / 15 / 25 kg" },
      { label: "Per pit", value: "2 bags (standard)" },
    ],
    keyFeatures: [
      "Absorbs up to 20× its dry volume in water",
      "Non-soluble: does not leach out during monsoons",
      "Non-corrosive natural mineral composition",
      "Forms a conductive, moisture-retaining layer that stabilises resistance around the electrode",
      "Supplied in moisture-protected bags",
    ],
    specTables: [
      {
        title: "Packaging & pit requirement",
        columns: ["Attribute", "Value"],
        rows: [
          ["Pack sizes", "10 kg · 15 kg · 25 kg"],
          ["Bag type", "Moisture-protected"],
          ["Typical requirement", "2 bags per standard 2 m / 3 m pit"],
          ["Rocky / high-resistivity strata", "Increased quantity, per soil resistivity survey"],
        ],
      },
    ],
    certifications: ["ISO 9001:2015 manufactured", "CE & RoHS compliant"],
  },
  {
    slug: "stormflash-15-ese-air-terminal",
    name: "Ash® Stormflash 15 — ESE Air Terminal",
    code: "ASH STORMFLASH 15",
    shortDescription:
      "Early Streamer Emission air terminal, ΔT 15 µs, to NF C 17-102 (2011) and UNE 21186:2011.",
    fullDescription:
      "The Ash® Stormflash 15 is an Early Streamer Emission (ESE) air terminal. It initiates an upward leader ahead of a natural lightning strike, intercepting the discharge at a controlled point and conducting it to the earth termination system. It is fully autonomous—no battery or external power source—and built in 304L (Inox) stainless steel for all-weather corrosion resistance.",
    keySpecs: [
      { label: "ΔT", value: "15 µs" },
      { label: "Rp at h = 5 m, L-IV", value: "51 m" },
      { label: "Material", value: "304L stainless" },
      { label: "Warranty", value: "20 years" },
    ],
    keyFeatures: [
      "Early Streamer Emission (ESE) air terminal",
      "Triggering time advance (ΔT): 15 µs",
      "Governing standards: NF C 17-102 (2011) and UNE 21186:2011",
      "304L (Inox) stainless steel, all-weather corrosion resistant",
      "100% autonomous: no battery or external power source",
      "Down-conductor compatibility: copper / G.I. tape and strip, round conductor, insulated / HVSC cables",
      "20-year warranty",
    ],
    specTables: [
      {
        title: "Protection radius Rp (m) · NF C 17-102 (2011)",
        columns: RADIUS_COLUMNS,
        highlightRow: 3,
        rows: [
          ["2", "13", "15", "18", "20"],
          ["3", "19", "22", "27", "31"],
          ["4", "25", "30", "36", "41"],
          ["5", "32", "37", "45", "51"],
          ["6", "32", "38", "46", "52"],
          ["8", "33", "39", "47", "54"],
          ["10", "34", "40", "49", "56"],
          ["20", "35", "44", "55", "63"],
          ["30", "35", "44", "58", "69"],
          ["40", "35", "44", "60", "72"],
        ],
      },
      {
        title: "Technical features",
        columns: ["Attribute", "Value"],
        rows: [
          ["Model", "Ash® Stormflash 15"],
          ["Type", "Early Streamer Emission air terminal"],
          ["Triggering time advance (ΔT)", "15 µs"],
          ["Governing standards", "NF C 17-102 (2011) · UNE 21186:2011"],
          ["Material", "304L (Inox) stainless steel"],
          ["Power supply", "100% autonomous (no battery or external source)"],
          ["Down-conductor compatibility", "Cu / G.I. tape & strip, round conductor, insulated / HVSC cables"],
          ["Warranty", "20 years"],
        ],
      },
    ],
    certifications: ["NF C 17-102 (2011)", "UNE 21186:2011", "CE & RoHS compliant"],
  },
  {
    slug: "stormflash-60-ese-air-terminal",
    name: "Ash® Stormflash 60 — ESE Air Terminal",
    code: "ASH STORMFLASH 60",
    shortDescription:
      "Early Streamer Emission air terminal, ΔT 60 µs, 70 kA (8/20 µs) impulse current rated.",
    fullDescription:
      "The Ash® Stormflash 60 is the high-advance Early Streamer Emission (ESE) air terminal in the Ash® Stormflash ESE series, rated for 70 kA (8/20 µs) impulse current. A single terminal on a 5 m mast covers a protection radius of up to 107 m at Level IV, reducing the number of terminals and down conductors on large roofs. Fully autonomous, in 304L (Inox) stainless steel.",
    keySpecs: [
      { label: "ΔT", value: "60 µs" },
      { label: "Impulse current", value: "70 kA (8/20 µs)" },
      { label: "Rp at h = 5 m, L-IV", value: "107 m" },
      { label: "Warranty", value: "20 years" },
    ],
    keyFeatures: [
      "Early Streamer Emission (ESE) air terminal",
      "Triggering time advance (ΔT): 60 µs",
      "70 kA (8/20 µs) impulse current rated",
      "Governing standards: NF C 17-102 (2011) and UNE 21186:2011",
      "304L (Inox) stainless steel, all-weather corrosion resistant",
      "100% autonomous: no battery or external power source",
      "Down-conductor compatibility: copper / G.I. tape and strip, round conductor, insulated / HVSC cables",
      "20-year warranty",
    ],
    specTables: [
      {
        title: "Protection radius Rp (m) · NF C 17-102 (2011)",
        columns: RADIUS_COLUMNS,
        highlightRow: 3,
        rows: [
          ["2", "31", "35", "39", "43"],
          ["3", "47", "52", "58", "63"],
          ["4", "63", "69", "78", "85"],
          ["5", "79", "86", "97", "107"],
          ["6", "79", "87", "97", "107"],
          ["8", "79", "88", "98", "108"],
          ["10", "79", "88", "99", "109"],
          ["15", "80", "89", "101", "111"],
          ["20", "80", "89", "102", "113"],
          ["45", "80", "89", "105", "119"],
          ["50", "80", "89", "105", "120"],
          ["80", "80", "89", "105", "120"],
          ["100", "80", "89", "105", "120"],
        ],
      },
      {
        title: "Technical features",
        columns: ["Attribute", "Value"],
        rows: [
          ["Model", "Ash® Stormflash 60"],
          ["Type", "Early Streamer Emission air terminal"],
          ["Triggering time advance (ΔT)", "60 µs"],
          ["Impulse current rating", "70 kA (8/20 µs)"],
          ["Governing standards", "NF C 17-102 (2011) · UNE 21186:2011"],
          ["Material", "304L (Inox) stainless steel"],
          ["Power supply", "100% autonomous (no battery or external source)"],
          ["Down-conductor compatibility", "Cu / G.I. tape & strip, round conductor, insulated / HVSC cables"],
          ["Warranty", "20 years"],
        ],
      },
    ],
    certifications: ["NF C 17-102 (2011)", "UNE 21186:2011", "CE & RoHS compliant"],
  },
  {
    slug: "lightning-flash-counter",
    name: "Ash® Lightning Flash Counter",
    code: "ASH FLASHCOUNT",
    shortDescription:
      "Self-powered, non-resettable strike counter mounted on the down conductor of ESE or conventional systems.",
    fullDescription:
      "The Ash® Lightning Flash Counter (model Flashcount) is a non-intrusive, self-powered strike counter mounted directly on the down conductor. A built-in inductive probe senses each lightning discharge captured by an ESE or conventional protection system and advances a non-resettable 6-digit electro-mechanical display, giving an audit-ready strike record. An inbuilt testing jack allows periodic site verification.",
    keySpecs: [
      { label: "Display", value: "6-digit, non-resettable" },
      { label: "Sensitivity", value: "> 250 A (8/20 µs)" },
      { label: "Rating", value: "100 kA (10/350 µs)" },
      { label: "Ingress", value: "IP 65" },
    ],
    keyFeatures: [
      "Non-intrusive: mounts directly along the down conductor",
      "Self-powered: no external supply required",
      "Non-resettable 6-digit electro-mechanical display for a permanent strike record",
      "Inbuilt testing jack for periodic site verification",
      "Retrofittable to ESE and conventional lightning protection systems",
    ],
    specTables: [
      {
        title: "Technical specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Model", "Flashcount"],
          ["Display", "6-digit electro-mechanical (non-resettable)"],
          ["Sensing method", "Built-in inductive proximity probe"],
          ["Current sensitivity (8/20 µs)", "> 250 A"],
          ["Lightning current rating (10/350 µs)", "100 kA"],
          ["Operating temperature", "-20 °C to +85 °C"],
          ["Ingress protection", "IP 65 (IEC 529)"],
          ["Enclosure", "Weatherproof industrial plastic"],
          ["Dimensions", "16 (L) × 9 (W) × 6 (H) cm"],
          ["Power requirement", "None (self-powered)"],
          ["Field testing", "Inbuilt testing jack"],
        ],
      },
    ],
  },
  {
    slug: "copper-bonded-earth-rod",
    name: "Ash® Copper Bonded Earth Rod",
    code: "ASH SPL-/2 · SPL-/3",
    shortDescription:
      "Copper bonded earth rod, 17.2 mm diameter, in 2 m and 3 m lengths for driven earthing in hard ground.",
    fullDescription:
      "The Ash® Copper Bonded Earth Rod (Ash Spl series) combines a high-strength core with a bonded copper outer layer—mechanical strength for driving into hard or rocky ground with copper's conductivity and corrosion resistance. Engineered to UL 467 and IS 3043 grounding specifications.",
    keySpecs: [
      { label: "Diameter", value: "17.2 mm" },
      { label: "Lengths", value: "2000 / 3000 mm" },
      { label: "MOC", value: "Copper bonded" },
      { label: "Design basis", value: "UL 467 · IS 3043" },
    ],
    keyFeatures: [
      "Engineered to UL 467 and IS 3043 grounding specifications",
      "Bonded copper layer for conductivity and corrosion resistance",
      "High-strength core for driving into hard or rocky ground",
      "Compatible with Ash® Backfill Compound and inspection chambers",
    ],
    specTables: [
      {
        title: "Model table",
        columns: ["Model code", "Length", "Diameter", "MOC"],
        rows: [
          ["Ash Spl-/2", "2000 mm", "17.2 mm", "Copper bonded"],
          ["Ash Spl-/3", "3000 mm", "17.2 mm", "Copper bonded"],
        ],
      },
    ],
    certifications: ["Engineered to UL 467 & IS 3043"],
  },
  {
    slug: "copper-gi-earthing-strips",
    name: "Ash® Copper & G.I. Earthing Strips / Flats",
    code: "ASH CU · G.I. FLATS",
    shortDescription:
      "99.9% electrolytic copper flats and hot-dip galvanized G.I. strips for bonding, earth grids and down-conductor runs.",
    fullDescription:
      "Electrolytic copper earthing flats, independently lab-verified at 99.9% copper purity, and hot-dip galvanized G.I. earthing strips to IS 2629 / IS 4759. Used for equipotential bonding, earth-grid interconnection between pits, and lightning protection down-conductor runs. Material test certificates are supplied with each batch.",
    keySpecs: [
      { label: "Copper purity", value: "99.9% Cu (lab-verified)" },
      { label: "Sizes", value: "25×3 · 25×6 · 50×6 mm" },
      { label: "G.I. finish", value: "Hot-dip galvanized" },
      { label: "Standard (G.I.)", value: "IS 2629 / IS 4759" },
    ],
    keyFeatures: [
      "Electrolytic copper flats with 99.9% copper purity, verified by independent metallurgical testing",
      "Hot-dip galvanized G.I. strips to IS 2629 / IS 4759",
      "For equipotential bonding, earth-grid interconnection and down-conductor runs",
      "Batch material test certificates supplied",
    ],
    specTables: [
      {
        title: "Standard sizes",
        columns: ["Material", "Sizes (W × T)", "Finish / grade", "Reference"],
        rows: [
          ["Copper flat", "25×3 mm · 25×6 mm · 50×6 mm", "Electrolytic, 99.9% Cu", "Lab-verified purity report"],
          ["G.I. strip", "25×3 mm · 25×6 mm · 50×6 mm", "Hot-dip galvanized", "IS 2629 / IS 4759"],
        ],
      },
    ],
  },

  // TODO: verify load rating and weight against Ash's actual molded product before launch.
  {
    slug: "earthing-pit-chamber-cover",
    name: "Ash® Earthing Pit Chamber Cover",
    code: "ASH CHAMBER",
    keySpecs: [{ label: "Material", value: "HDPE" }, { label: "Shape", value: "Round" }, { label: "Load", value: "5 t (foot traffic)" }],
    shortDescription:
      "HDPE inspection chamber cover that protects the earthing pit while keeping the terminal accessible for testing.",
    fullDescription:
      "The Ash Earthing Pit Chamber Cover sits over the earthing pit, protecting the electrode terminal from surface damage and debris while keeping it accessible for periodic testing and maintenance. Molded from durable HDPE for long outdoor service life.",
    keyFeatures: [
      "Durable HDPE construction, corrosion-resistant",
      "Round chamber design for standard pit sizes",
      "Load-rated cover for foot traffic areas",
      "Removable lid for easy access during testing",
    ],
    specTables: [
      {
        title: "Technical Specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Material", "HDPE"],
          ["Shape", "Round"],
          ["Load capacity", "5 Ton (foot-traffic rated)"],
          ["Weight", "approx. 5 kg"],
        ],
      },
    ],
  },

  // TODO: verify plate dimensions against Ash's manufactured sizes before launch.
  {
    slug: "copper-earthing-plate",
    name: "Ash® Copper Earthing Plate",
    code: "ASH CU PLATE",
    keySpecs: [{ label: "Plate", value: "600 × 600 mm" }, { label: "Thickness", value: "3 mm" }, { label: "Standard", value: "IS 3043 · IEC 60364" }],
    shortDescription:
      "Traditional copper plate electrode for transformer and substation earthing, built to IS 3043.",
    fullDescription:
      "The Ash Copper Earthing Plate is a solid copper plate electrode used for transformer neutral earthing and substation grounding, connected via a bolted copper strip. Built to IS 3043 and IEC 60364 standards.",
    keyFeatures: [
      "Solid copper construction for maximum conductivity",
      "Bolted-lug strip connection for reliable equipment bonding",
      "Complies with IS 3043 and IEC 60364",
      "Suited to transformer and substation earthing applications",
    ],
    specTables: [
      {
        title: "Technical Specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Plate size", "600 × 600 mm"],
          ["Plate thickness", "3 mm"],
          ["Connection type", "Bolted lug with copper strip"],
          ["Standard compliance", "IS 3043, IEC 60364"],
        ],
      },
    ],
    certifications: ["IS 3043 Compliant", "IEC 60364 Compliant"],
  },

  // TODO: verify bus bar sizing against Ash's manufactured product before launch.
  {
    slug: "gi-test-link",
    name: "Ash® GI Test Link",
    code: "ASH TEST LINK",
    keySpecs: [{ label: "Material", value: "PVC-coated G.I." }, { label: "Type", value: "Semi-automatic" }, { label: "Bus bar", value: "40 × 6 mm" }],
    shortDescription:
      "PVC-coated galvanized test link for periodic earth resistance testing without disturbing the main connection.",
    fullDescription:
      "The Ash GI Test Link allows earth resistance testing to be carried out at the pit without disconnecting the main earthing conductor — a semi-automatic bus bar link mounted on a PVC-coated galvanized base.",
    keyFeatures: [
      "Enables earth resistance testing without disturbing the main connection",
      "PVC-coated galvanized iron construction, corrosion-resistant",
      "Semi-automatic link mechanism",
      "Standard bus bar sizing for straightforward installation",
    ],
    specTables: [
      {
        title: "Technical Specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Material", "PVC-coated galvanized iron"],
          ["Type", "Semi-automatic"],
          ["Bus bar size", "40 × 6 mm"],
        ],
      },
    ],
  },

  // TODO: verify base plate and terminal dimensions against Ash's actual manufactured rod before launch. Do not use "Thor" or any competitor model naming for this product.
  {
    slug: "air-termination-rod",
    name: "Ash® Air Termination Rod",
    code: "ASH AIR ROD",
    keySpecs: [{ label: "Type", value: "Conventional air terminal" }, { label: "Base plate", value: "70 × 70 × 5 mm" }, { label: "Terminal", value: "15 mm" }],
    shortDescription:
      "Conventional passive lightning air termination rod — a simpler alternative to the Ash® Stormflash ESE terminal for standard-risk installations.",
    fullDescription:
      "The Ash Air Termination Rod is a conventional lightning rod, providing a direct strike point connected to the down conductor and earth termination system. Suited to standard-risk installations where an Ash® Stormflash ESE terminal is not required.",
    keyFeatures: [
      "Conventional passive air termination — no electronics, nothing to fail",
      "Corrosion-resistant construction for long outdoor service life",
      "Pairs with Ash earthing electrodes for a complete strike-to-ground path",
      "No external power supply required",
    ],
    specTables: [
      {
        title: "Technical Specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Type", "Lightning air termination rod"],
          ["Base plate", "70 × 70 × 5 mm"],
          ["Terminal", "15 mm"],
        ],
      },
    ],
  },

  // TODO: full dimensional spec (length, width, thickness, hole spacing) not yet available — confirm with Ash manufacturing before publishing detailed specs. Keep this table minimal until verified rather than inventing dimensions.
  {
    slug: "copper-earthing-busbar",
    name: "Ash® Copper Earthing Busbar",
    code: "ASH CU BUSBAR",
    keySpecs: [{ label: "Material", value: "Copper" }, { label: "Finish", value: "Bare" }],
    shortDescription:
      "Perforated copper busbar for consolidating multiple earth connections at a single equipotential bonding point.",
    fullDescription:
      "The Ash Copper Earthing Busbar provides a single, perforated copper bonding point for consolidating multiple earth conductors — commonly used in electrical panels and equipotential bonding installations.",
    keyFeatures: [
      "Solid copper construction for high conductivity",
      "Multiple pre-drilled mounting holes for flexible conductor termination",
      "Suited to panel and equipotential bonding applications",
    ],
    specTables: [
      {
        title: "Technical Specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Material", "Copper"],
          ["Finish", "Bare"],
        ],
      },
    ],
  },

  // TODO: gauge/diameter and coil length not yet available — confirm with Ash manufacturing before publishing full specs.
  {
    slug: "aluminium-earth-conductor",
    name: "Ash® Aluminium Earth Conductor",
    code: "ASH AL CONDUCTOR",
    keySpecs: [{ label: "Material", value: "Aluminium" }, { label: "Form", value: "Bare wire, coiled" }],
    shortDescription:
      "Flexible aluminium conductor wire for earth bonding runs where copper isn't required.",
    fullDescription:
      "Ash Aluminium Earth Conductor is a flexible bare aluminium wire used for earth bonding runs and conductor connections where a lighter-weight, cost-effective alternative to copper is suitable.",
    keyFeatures: [
      "Lightweight, flexible aluminium construction",
      "Cost-effective alternative to copper for suitable applications",
      "Supplied in coil form for on-site cutting to length",
    ],
    specTables: [
      {
        title: "Technical Specification",
        columns: ["Attribute", "Value"],
        rows: [
          ["Material", "Aluminium"],
          ["Form", "Bare wire, coiled"],
        ],
      },
    ],
  },

  // TODO: exact mould sizing/weld charge weights depend on conductor size ordered — confirm product variants with Ash manufacturing before publishing a full ordering table.
  {
    slug: "exothermic-welding-kit",
    name: "Ash® Exothermic Welding Kit",
    code: "ASH EXO KIT",
    keySpecs: [{ label: "Bond", value: "Molecular weld" }, { label: "Kit", value: "Mould · clamp · charges" }],
    shortDescription:
      "Complete exothermic welding kit for making permanent, low-resistance molecular bonds between earthing conductors.",
    fullDescription:
      "The Ash Exothermic Welding Kit creates a permanent, molecular weld between copper conductors and earthing components — a bond that won't loosen, corrode, or increase in resistance over time, unlike mechanical clamped connections. Includes mould, handle clamp, and starting materials.",
    keyFeatures: [
      "Creates a permanent molecular bond, not a mechanical clamp connection",
      "Weld resistance doesn't degrade over time, unlike bolted or clamped joints",
      "Complete kit: mould, handle clamp, and welding materials included",
      "Suited to below-ground and permanently inaccessible connections",
    ],
    specTables: [
      {
        title: "Kit Contents",
        columns: ["Component"],
        rows: [
          ["Graphite mould"],
          ["Handle clamp"],
          ["Welding powder charges"],
          ["Ignition tools"],
        ],
      },
    ],
  },
];


const productsBySlug = new Map(products.map((p) => [p.slug, p]));

export function getProduct(slug: string): Product | undefined {
  return productsBySlug.get(slug);
}

/** "Ash® Chemical Earthing Electrode" → "Chemical Earthing Electrode"; ESE models keep the brand: "Ash® Stormflash 15". */
export function shortProductName(name: string): string {
  return name.replace(/^Ash® (?!Stormflash)/, "").replace(/ — .*/, "");
}
