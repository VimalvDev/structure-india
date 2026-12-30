export type CategoryId = "earthing" | "lightning" | "accessories";
export type SpecTable = { title: string; head: string[]; rows: (string | number)[][]; numeric?: boolean };
export type Item = { id: string; name: string; image: string; text: string; note?: string; alt?: string };
export type Product = {
  slug: string; category: CategoryId; name: string; image: string; tag: string; summary: string;
  /** Alt text for `image` where the name alone does not describe it. */
  alt?: string;
  /** The text in the red contact band at the foot of the product page. */
  ask: string;
  model?: string; key?: [string, string][]; overview?: string; features?: string[]; tables?: SpecTable[]; install?: string[];
  gallery?: { src: string; label: string; photo?: boolean }[];
  /** Parts sold one by one under this product, each with its own picture. */
  items?: Item[]; itemsTitle?: string;
  /** A short titled list under "What it does". */
  list?: { title: string; items: string[] };
  /** Optional headings and extra blocks; without them the page uses the shared defaults. */
  featuresTitle?: string; installTitle?: string;
  /** A second numbered list beside the install steps, in place of the pit picture. */
  moving?: { title: string; steps: string[] };
  /** A closing note; `link` is [part of the text, page it links to]. */
  note?: { text: string; link: [string, string] };
  askTitle?: string;
  meta?: { title?: string; description: string };
  /** A shorter name for the Products menu. */
  menu?: string;
};

export const categories: { id: CategoryId; name: string; short: string; list: string; image: string }[] = [
  { id: "earthing", name: "Chemical earthing and earthing compound", short: "Chemical earthing", list: "Electrodes, copper bonded rods, mobile earthing kits, backfill compound", image: "electrode-top" },
  { id: "lightning", name: "Lightning protection system", short: "Lightning protection", list: "Ash Stormflash 60 and 15, flash counter, passive arresters", image: "sf60" },
  { id: "accessories", name: "Earthing accessories and exothermic welding material", short: "Accessories and welding", list: "Clamps, flanges, insulators, pit covers, weld joints", image: "4way" },
];

export const radius: Record<"60" | "15", Record<number, [number, number, number, number]>> = {
  "60": { 2: [31, 35, 39, 43], 3: [47, 52, 58, 63], 4: [63, 69, 78, 85], 5: [79, 86, 97, 107], 6: [79, 87, 97, 107], 8: [79, 88, 98, 108], 10: [79, 88, 99, 109], 15: [80, 89, 101, 111], 20: [80, 89, 102, 113], 45: [80, 89, 105, 119], 50: [80, 89, 105, 120], 80: [80, 89, 105, 120], 100: [80, 89, 105, 120] },
  "15": { 2: [13, 15, 18, 20], 3: [19, 22, 27, 31], 4: [25, 30, 36, 41], 5: [32, 37, 45, 51], 6: [32, 38, 46, 52], 8: [33, 39, 47, 54], 10: [34, 40, 49, 56], 20: [35, 44, 55, 63], 30: [35, 44, 58, 69], 40: [35, 44, 60, 72] },
};

const radiusTable = (m: "60" | "15"): SpecTable => ({
  title: "Protection radius in metres, NF C 17-102 (2011)",
  head: ["Mast height", "Level I", "Level II", "Level III", "Level IV"], numeric: true,
  rows: Object.entries(radius[m]).map(([h, r]) => [`${h} m`, ...r]),
});

const eseTable = (model: string, dt: string, impulse?: string): SpecTable => ({
  title: "Technical features", head: ["Attribute", "Value"],
  rows: [
    ["Model", model], ["Type", "Early Streamer Emission air terminal"], ["Triggering time advance (ΔT)", dt],
    ...(impulse ? [["Impulse current", impulse]] : []),
    ["Standards", "NF C 17-102 (2011), UNE 21186:2011"], ["Material", "304L stainless steel"],
    ["Power supply", "None. No battery or outside source"], ["Down conductor", "Copper or G.I. tape, round conductor, insulated HVSC cable"], ["Warranty", "20 years"],
  ],
});

export const accessories: Item[] = [
  { id: "4-way-clamp", name: "Ash 4 Way Clamp", note: "Brass, for strip", image: "4way", text: "Brass plates with four slotted screws. Joins copper strips where they cross." },
  { id: "dc-clamp", name: "Ash DC Clamp", image: "dcclamp", text: "Moulded body with a strip slot and two brass bolts." },
  { id: "u-flange-with-dc-clamp", name: "Ash U-Flange with DC Clamp", image: "uflangedc", text: "DC clamp fixed on a bolted U-flange." },
  { id: "la-base-support-insulator", name: "Ash LA Base Support Insulator", image: "insulator", text: "Moulded insulator with a threaded brass insert, for the arrester base." },
  { id: "u-flange", name: "Ash U-Flange", image: "uflange", text: "Steel bracket with two side bolts and one top bolt." },
  { id: "holding-flange", name: "Ash Holding Flange", image: "holding", text: "Wall plate and arm with a bolted pipe clamp." },
  { id: "two-way-flange", name: "Ash Two-Way Flange", image: "twoway", text: "Clamps two parallel pipes together." },
  { id: "parallel-flange", name: "Ash Parallel Flange", image: "parallel", text: "Flat arm with a pipe clamp at each end." },
  { id: "insulated-support", name: "Ash Insulated Support", image: "support", text: "Insulated base with a hex coupling and steel tube." },
  { id: "four-way-clamp", name: "Ash Four-way Clamp", note: "Cast", image: "4waycast", text: "Cast plates with four corner bolts and a centre hole." },
];

export type Conductor = "Cable" | "Rod" | "Strip" | "Steel";
export type Joint = Item & { code: string };
export type JointGroup = { id: string; name: string; pair: [Conductor, Conductor]; joints: Joint[] };

// Ids that were on the site before the joints were grouped; links to them must keep working.
const oldIds: Record<string, string> = { "Horizontal Joint": "horizontal", "Bar Run to Ground Rod Joint": "bar-run-to-ground-rod" };
const group = (pair: [Conductor, Conductor], rows: [string, string, string, string][]): JointGroup => {
  const name = `${pair[0]} to ${pair[1].toLowerCase()}`;
  return { id: name.toLowerCase().replace(/ /g, "-"), name, pair, joints: rows.map(([n, code, image, text]) => ({ id: oldIds[n] ?? n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""), name: `Ash ${n}`, code, image, text })) };
};

export const jointGroups: JointGroup[] = [
  group(["Cable", "Cable"], [
    ["Straight Joint", "CC1", "jstraight", "Two cable ends, end to end."],
    ["TEE-Joint", "CC2", "jtee", "A branch cable off a running cable."],
    ["X-Joint", "CC4", "jx", "Two cables crossing at one level."],
    ["Parallel Tap Joint", "CC6", "exo/parallel", "A cable end joined beside a running cable."],
    ["Parallel Run Joint", "CC14", "exo/parallelrun", "Two running cables joined side by side."],
    ["Cross-Over Joint", "CC11", "exo/crossover", "One cable passing over another, neither one cut."],
  ]),
  group(["Cable", "Rod"], [
    ["Horizontal Joint", "CR1", "jhoriz", "A cable end on top of a ground rod."],
    ["Running Cable on Rod Joint", "CR2", "exo/rodthrough", "A running cable on top of a ground rod."],
    ["Cable Run and Tap on Rod Joint", "CR17", "exo/rod3", "A running cable and a second cable end on one rod."],
    ["Two Cable Runs on Rod Joint", "CR24", "exo/rod4", "Two running cables on one rod."],
    ["Cable and Rod In-Line Joint", "CC1", "exo/rodinline", "A cable end joined to a rod end in one line."],
  ]),
  group(["Rod", "Rod"], [
    ["Rod Straight Joint", "CC1", "exo/rrsplice", "Two rod ends, end to end."],
    ["Rod TEE-Joint", "CC2", "exo/rrtee", "A rod end joined to a running rod."],
    ["Rod X-Joint", "CC4", "exo/rrcross", "Two rods crossing at one level."],
    ["Rod Side Joint", "CR1", "exo/rrside", "A rod end on the side of an upright rod."],
    ["Rod Side Cross Joint", "CR2", "exo/rrsidecross", "Rods on both sides of an upright rod."],
  ]),
  group(["Strip", "Strip"], [
    ["Strip Straight Joint, Flat", "BB7", "exo/sflat", "Two strips lying flat, end to end."],
    ["Strip Straight Joint, On Edge", "BB1", "exo/sedge", "Two strips standing on edge, end to end."],
    ["Strip TEE-Joint", "BB14", "exo/stee", "A branch strip off a running strip."],
    ["Strip X-Joint", "BB41", "exo/scross", "One strip crossing over another."],
    ["Strip Drop Joint", "BB3", "exo/sdrop", "A strip going down from a running strip."],
  ]),
  group(["Strip", "Rod"], [
    ["Strip End on Rod Joint", "BR1", "exo/srod", "A strip end on top of a ground rod."],
    ["Bar Run to Ground Rod Joint", "BR2", "jbar", "A running strip across a ground rod."],
  ]),
  group(["Cable", "Strip"], [
    ["Cable and Strip In-Line Joint", "CB1", "exo/csinline", "A cable end joined to a strip end in one line."],
    ["Cable to Strip TEE-Joint", "CB4", "exo/cstee", "A cable end on the side of a running strip."],
    ["Strip to Cable TEE-Joint", "CB5", "exo/scable", "A strip end on a running cable."],
  ]),
  group(["Cable", "Steel"], [
    ["Cable End on Steel Joint", "CS1", "exo/csteel", "A cable end welded to a steel surface."],
    ["Running Cable on Steel Joint", "CS2", "exo/csteelthrough", "A running cable welded to a steel surface."],
  ]),
  group(["Strip", "Steel"], [
    ["Strip End on Upright Steel Joint", "BS1", "exo/ssteelv", "A strip end on an upright steel surface."],
    ["Strip End on Flat Steel Joint", "BS2", "exo/ssteel", "A strip end on a flat steel surface."],
    ["Running Strip on Steel Joint", "BS3", "exo/ssteelthrough", "A running strip on a flat steel surface."],
  ]),
];
export const joints: Joint[] = jointGroups.flatMap((g) => g.joints);

export const weldKit: Item[] = [
  { id: "graphite-mould", name: "Graphite Mould", image: "mould", text: "Made for one joint type and one set of conductor sizes." },
  { id: "handle-clamp", name: "Handle Clamp", image: "exo/clamp", text: "Holds the two halves of the mould shut during the weld." },
  { id: "welding-powder", name: "Welding Powder", image: "exo/powder-packets", alt: "Ash exothermic welding powder in foil packets", text: "Copper oxide and aluminium powder in sealed foil packets, one charge size per packet." },
];

export const weld = {
  sizes: { title: "Conductor sizes", head: ["Conductor", "Sizes"], rows: [["Cable", "16 to 300 sq. mm"], ["Rod", "17.2 mm, other sizes to order"], ["Strip", "25 × 3, 25 × 6 and 50 × 6 mm, other sizes to order"]] } as SpecTable,
  steps: ["Clean the conductors to bright metal. Remove oil, rust, paint and moisture.", "Warm the mould to drive out moisture. A damp mould makes a weak weld and can throw out hot metal.", "Set the conductors in the mould and lock the handle clamp.", "Put the steel disc in the bottom of the crucible, pour in the powder and add the starting powder on top.", "Close the lid, stand to one side and light it with the flint igniter.", "Let the metal set, open the mould and brush out the slag before the next joint."],
  safety: "Wear gloves, goggles and full sleeves, and keep people and anything that can burn away from the mould. The work must be done by a trained person.",
  faqs: [
    { q: "How do we choose the mould?", a: "Send the two conductors, their sizes and the position of the joint. One mould makes one joint type in one set of sizes." },
    { q: "How much powder does a joint need?", a: "It depends on the conductor sizes and the joint. We send the charge that matches the mould. Do not use a different charge size." },
    { q: "Can copper be welded to G.I. or structural steel?", a: "Yes. Clean the spot to bare steel first, and protect the steel around the joint again afterwards." },
    { q: "When is a clamp better than a weld?", a: "Use a clamp where the joint must be opened, such as at a test link. Weld the joints that will be buried." },
  ],
};

const pic = (n: string) => `/img/products/${n}.webp`;

export const products: Product[] = [
  {
    slug: "chemical-earthing-electrode", category: "earthing", name: "Ash Chemical Earthing Electrode", image: "electrode-top", model: "Ash-19, Ash-39, Ash-50 and Ash-60",
    tag: "G.I. or copper, 2 m and 3 m", summary: "Pipe-in-pipe electrode filled with conductive gel compound, in G.I. or copper. Made as per IS 3043. It needs no salt and no yearly watering.", ask: "Send the model, quantity and delivery place. A pit takes about 2 bags of backfill compound, so tell us if you need those too.",
    gallery: [{ src: pic("electrode-top"), label: "G.I. and copper electrodes, terminal end" }, { src: pic("electrode"), label: "Ash-39, Ash-19, Ash-60 and Ash-50" }, { src: "/img/pit-section.webp", label: "In the pit, with cover" }],
    key: [["Lengths", "2 m and 3 m"], ["Material", "G.I. or copper"], ["Galvanising", "80 to 100 microns, inside and out"], ["Terminal", "Flat strip with two holes"], ["Standard", "IS 3043"]],
    overview: "An outer pipe holds an inner pipe or copper strip, and the space between them is filled with gel compound. The core that carries the fault current never touches the soil, so it does not corrode and the resistance stays steady through dry and wet months. G.I. models use ISI-marked tube, hot-dip galvanised inside and out.",
    features: ["Tested and certified by CPRI, Bhopal and RDSO, Lucknow", "ISI-marked G.I. tube, hot-dip galvanised to 80 to 100 microns inside and out", "Ash-19 for LT, Ash-39 for HT and lightning arrester earthing", "Ash-50 and Ash-60 where only copper is allowed", "Can be laid as a grid, mesh or tripod for large sites", "Every original electrode carries the Ash hologram"],
    tables: [{ title: "Models", head: ["Model", "Length", "Outer dia (D2)", "Inner pipe or core", "Terminal", "Material", "Surface area (approx.)", "Recommended for"], rows: [
      ["Ash-19/2", "2000 mm", "46–50 mm", "22–25 mm pipe", "12 mm", "G.I.", "3,14,000 sq. mm", "LT installations"],
      ["Ash-19/3", "3000 mm", "46–50 mm", "22–25 mm pipe", "12 mm", "G.I.", "4,71,000 sq. mm", "LT installations"],
      ["Ash-39/2", "2000 mm", "76–80 mm", "37–40 mm pipe", "14 mm", "G.I.", "5,02,400 sq. mm", "HT and lightning arrester"],
      ["Ash-39/3", "3000 mm", "76–80 mm", "37–40 mm pipe", "14 mm", "G.I.", "7,53,600 sq. mm", "HT and lightning arrester"],
      ["Ash-50/2", "2000 mm", "47–50 mm", "40×3 mm Cu strip", "12 mm", "Copper", "3,14,000 sq. mm", "Pure copper earthing sites"],
      ["Ash-50/3", "3000 mm", "47–50 mm", "40×3 mm Cu strip", "12 mm", "Copper", "4,71,000 sq. mm", "Pure copper earthing sites"],
      ["Ash-60/2", "2000 mm", "60–63 mm", "50×3 mm Cu strip", "12 mm", "Copper", "3,95,640 sq. mm", "Heavy-duty copper earthing"],
      ["Ash-60/3", "3000 mm", "60–63 mm", "50×3 mm Cu strip", "12 mm", "Copper", "5,93,460 sq. mm", "Heavy-duty copper earthing"],
    ] }],
    install: ["Pick a spot with clay or naturally moist soil if the site allows it.", "Bore a 6 to 8 inch pit, 2 m or 3 m deep to match the electrode.", "Stand the electrode in the pit with the terminal on top. Do not hammer it.", "Fill around it with Ash backfill compound mixed with water. A pit takes about 2 bags, more in rock.", "Connect the copper or G.I. wire or strip to the terminal.", "Fit the chamber with its cover on top and coat the terminal with petroleum jelly. Keep the pit watered for 6 to 7 days."],
  },
  {
    slug: "copper-bonded-earth-rod", category: "earthing", name: "Ash Copper Bonded Rod", image: "rods", model: "Ash Spl-/2 and Ash Spl-/3",
    tag: "17.2 mm, 2 m and 3 m", summary: "Pointed copper bonded rod for hard or rocky ground, with three terminal types.", ask: "Send the length (2 m or 3 m), quantity and terminal type: drilled end, four-hole flat or cross strip.",
    key: [["Diameter", "17.2 mm"], ["Lengths", "2 m and 3 m"], ["Material", "Copper bonded"], ["Terminal", "Drilled end, four-hole flat or cross strip"], ["Design basis", "IS 3043"]],
    overview: "Use it in hard or rocky ground, where a wide pit is difficult to dig. The bonded copper layer carries the current and protects the core from corrosion. Order it with a drilled end, a flat palm with four holes, or a cross strip with two holes.",
    features: ["Pointed end for driving", "Three terminal types", "Bonded copper outer layer", "Works with Ash backfill compound and pit covers"],
    tables: [{ title: "Models", head: ["Model", "Length", "Diameter", "Material"], rows: [["Ash Spl-/2", "2000 mm", "17.2 mm", "Copper bonded"], ["Ash Spl-/3", "3000 mm", "17.2 mm", "Copper bonded"]] }],
  },
  {
    slug: "mobile-earthing-kit", category: "earthing", name: "Ash Mobile Earthing Kit", image: "mobile-kit", model: "Ash Mobile-19 and Ash Mobile-39",
    tag: "1 m electrode, movable and reusable", summary: "Movable earthing for generators, vehicles and temporary sites. Fit it, use it, take it out and carry it to the next place.",
    askTitle: "Ask for a mobile earthing kit", ask: "Send the generator size in kVA or the type of vehicle, the usual soil, and how often it moves.",
    meta: { title: "Ash Mobile Earthing Kit for generators, vehicles and temporary sites", description: "Movable, reusable earthing kit with a 1 m Ash® gel electrode, copper cable and backfill compound. For diesel generators, mobile towers, site offices and temporary power." },
    key: [["Electrode length", "1 m"], ["Material", "G.I., hot-dip galvanised"], ["Fitting", "Upright in a hole or flat in a trench"], ["Terminal", "Flat strip with two holes"], ["Reuse", "Yes, after cleaning and checking"]],
    overview: "A short Ash® gel electrode with its own cable and backfill compound, for equipment that does not stay in one place. It has the same pipe in pipe build as the fixed Ash® electrode, in a 1 m length that can be lifted out and used again.\n\nA 1 m electrode reads a little over twice as high as a 3 m electrode in the same soil. Where the reading must be lower, two kits joined together and set 2 m apart bring it down to a little over half.",
    featuresTitle: "Where it is used",
    features: ["Diesel generators on trolleys and trucks", "Mobile telecom towers and communication vehicles", "Site offices, labour camps and construction machines", "Mobile hospitals and ATM vans", "Event power and temporary connections", "A stand-in while a permanent earth pit is being repaired"],
    tables: [
      { title: "Models", head: ["Model", "Length", "Outer dia", "Inner pipe", "Terminal hole", "Material", "Surface area (approx.)", "Used for"], rows: [
        ["Ash Mobile-19", "1000 mm", "46–50 mm", "22–25 mm", "12 mm", "G.I.", "1,57,000 sq. mm", "Communication vehicles, site offices, CCTV and small loads"],
        ["Ash Mobile-39", "1000 mm", "76–80 mm", "37–40 mm", "14 mm", "G.I.", "2,51,200 sq. mm", "Diesel generators and mobile telecom towers"],
      ] },
      { title: "What is in the kit", head: ["Item", "Detail"], rows: [
        ["Ash® gel electrode", "1 no., 1 m long"],
        ["Copper earth cable", "Green insulated, lugs at both ends, length and size as per your equipment"],
        ["Ash® backfill compound", "1 bag, 10 kg"],
        ["Nuts, bolts and washers", "1 set for the terminal"],
        ["Extra electrodes", "To order, for joining two or more"],
      ] },
    ],
    installTitle: "Fitting it",
    install: ["Pick moist ground close to the equipment, clear of buried cables and pipes.", "Bore a hole about 1 m deep. In rocky ground, dig a shallow trench and lay the electrode flat.", "Place the electrode with the terminal above the ground. Do not hammer it.", "Pack it with Ash® backfill compound mixed with water, and wet the soil around it.", "Bolt one end of the cable to the terminal and the other to the earth point of the equipment.", "Measure with an earth tester before starting the equipment. If the reading is high, join a second electrode."],
    moving: { title: "Moving it", steps: ["Switch off and isolate the equipment before opening the earth cable. Never disconnect it while the equipment is running.", "Loosen the soil and lift the electrode by the pipe, not by the terminal.", "Wash it and check the pipe, cap, terminal and galvanising. Do not reuse a damaged electrode.", "Fill the hole, and use fresh compound at the next place."] },
    note: { text: "For a building, substation or lightning arrester, use a 2 m or 3 m Ash® electrode in a permanent pit. This kit is also not the clip-on earthing set that linemen use on an isolated overhead line.", link: ["2 m or 3 m Ash® electrode", "/products/chemical-earthing-electrode"] },
  },
  {
    slug: "earthing-backfill-compound", category: "earthing", name: "Ash Earthing Backfill Compound", image: "bag", model: "Ash B-F-C",
    tag: "10, 15 and 25 kg bags", summary: "Natural mineral compound that turns to gel with water and keeps moisture around the electrode.", ask: "Send the number of pits and the bag size: 10, 15 or 25 kg. Allow about 2 bags a pit, and more in rock.",
    gallery: [{ src: pic("bag"), label: "Bag and compound" }, { src: "/img/pit-section.webp", label: "Packed around the electrode" }],
    key: [["Water uptake", "Up to 20 times its dry volume"], ["Bags", "10, 15 and 25 kg"], ["Per pit", "About 2 bags"], ["Solubility", "Does not dissolve or wash away"]],
    overview: "Mixed with water and packed around the electrode, the powder becomes a gel that joins the electrode to the soil. It absorbs up to 20 times its dry volume in water. Salt washes out of a pit in the monsoon; this compound does not dissolve, and it does not corrode the electrode.",
    features: ["Made of natural minerals", "Absorbs water from the surrounding soil", "Non-corrosive", "Also used to refill an existing Ash pit after a long period"],
    list: { title: "What it does for the pit", items: ["Gives fault current a low-resistance path into the soil", "Holds moisture, so the reading stays steady", "Sits between the electrode and the soil, which reduces corrosion", "Works with active and passive lightning arresters"] },
    tables: [{ title: "Packing and quantity", head: ["Attribute", "Value"], rows: [["Bag sizes", "10, 15 and 25 kg"], ["Bag type", "Moisture protected"], ["Typical requirement", "2 bags for a 2 m or 3 m pit"], ["Rocky or high-resistivity ground", "More, as per the soil"]] }],
  },
  {
    slug: "stormflash-60-ese-air-terminal", category: "lightning", name: "Ash Stormflash 60", image: "sf60", model: "ESE lightning conductor, ΔT 60 µs",
    tag: "ESE arrester, up to 107 m radius on a 5 m mast", summary: "Active lightning arrester for large sites. One terminal on a 5 m mast covers a radius of up to 107 m at Level IV.", ask: "Send the building's length, width and height, and the protection level if you have it. We will check the radius before we quote.",
    gallery: [{ src: pic("sf60"), label: "Ash Stormflash 60" }, { src: "/img/photo-sf60.webp", label: "Product photo", photo: true }],
    key: [["Triggering advance (ΔT)", "60 µs"], ["Impulse current", "70 kA (8/20 µs), tested at CPRI"], ["Radius, 5 m mast, Level IV", "107 m"], ["Material", "304L stainless steel"], ["Warranty", "20 years"]],
    overview: "An Early Streamer Emission terminal sends its upward leader ahead of a plain rod, so it catches a strike from further away and leads it down one planned path to earth. At Level I, the strictest, a 5 m mast still covers 79 m. It works without a battery or any outside power.",
    features: ["Complies with NF C 17-102 (2011) and UNE 21186:2011", "70 kA (8/20 µs) impulse current tested at CPRI, Government of India", "304L stainless steel body", "Takes copper or G.I. tape, round conductor or insulated HVSC cable"],
    tables: [radiusTable("60"), eseTable("Ash Stormflash 60", "60 µs", "70 kA (8/20 µs)")],
  },
  {
    slug: "stormflash-15-ese-air-terminal", category: "lightning", name: "Ash Stormflash 15", image: "sf15", model: "ESE lightning conductor, ΔT 15 µs",
    tag: "ESE arrester, up to 51 m radius on a 5 m mast", summary: "Active lightning arrester for smaller buildings. One terminal on a 5 m mast covers a radius of up to 51 m at Level IV.", ask: "Send the building's length, width and height, and the protection level if you have it. We will check the radius before we quote.",
    gallery: [{ src: pic("sf15"), label: "Ash Stormflash 15" }, { src: "/img/photo-sf15.webp", label: "Product photo", photo: true }],
    key: [["Triggering advance (ΔT)", "15 µs"], ["Radius, 5 m mast, Level IV", "51 m"], ["Material", "304L stainless steel"], ["Warranty", "20 years"]],
    overview: "For a building that fits inside a smaller circle: 51 m on a 5 m mast at Level IV, or 32 m at Level I. It works on the same principle as the Ash Stormflash 60, without a battery or any outside power.",
    features: ["Complies with NF C 17-102 (2011) and UNE 21186:2011", "304L stainless steel body", "Takes copper or G.I. tape, round conductor or insulated HVSC cable"],
    tables: [radiusTable("15"), eseTable("Ash Stormflash 15", "15 µs")],
  },
  {
    slug: "lightning-flash-counter", category: "lightning", name: "Ash Lightning Flash Counter", image: "counter", model: "Ash Flashcount",
    tag: "6 digits, IP 65, no power supply", summary: "Counts every lightning strike above 250 A that passes down the conductor, with no power supply.", ask: "Send the number of down conductors. Each counter records the strikes on the conductor it is fixed to.",
    gallery: [{ src: pic("counter"), label: "Ash Flashcount" }, { src: "/img/photo-counter.webp", label: "Front view", photo: true }],
    key: [["Display", "6 digits, cannot be reset"], ["Sensitivity", "Above 250 A (8/20 µs)"], ["Lightning current", "100 kA (10/350 µs)"], ["Protection", "IP 65"], ["Size", "16 × 9 × 6 cm"]],
    overview: "Fits anywhere along the down conductor, on a new system or an existing one. A built-in inductive probe senses the strike and moves an electro-mechanical counter, so there is a permanent record. A testing jack on the side lets you check it on site.",
    features: ["Mounts on the down conductor without cutting it", "No power supply", "Works from −20 °C to +85 °C", "Can be added to an existing lightning system"],
    tables: [{ title: "Specification", head: ["Attribute", "Value"], rows: [["Model", "Ash Flashcount"], ["Display", "6-digit electro-mechanical, non-resettable"], ["Sensing", "Built-in inductive proximity probe"], ["Sensitivity (8/20 µs)", "> 250 A"], ["Lightning current rating (10/350 µs)", "100 kA"], ["Operating temperature", "−20 °C to +85 °C"], ["Ingress protection", "IP 65 (IEC 529)"], ["Enclosure", "Weatherproof industrial plastic"], ["Dimensions", "16 (L) × 9 (W) × 6 (H) cm"], ["Power", "None, self-powered"], ["Field testing", "Built-in testing jack"]] }],
  },
  {
    slug: "passive-lightning-arrester", category: "lightning", name: "Ash Passive Lightning Arrester", image: "passive", model: "Copper and brass, multi-spike",
    tag: "16 mm × 1150 mm", summary: "Conventional copper arrester with a centre spike and side spikes on a brass hub.", ask: "Send the quantity, and say if you need it with or without the base plate.",
    key: [["Type", "Conventional, multi-spike"], ["Material", "Copper rod, brass hub"], ["Size", "16 mm × 1150 mm"], ["Base plate", "With or without"]],
    overview: "For buildings where a conventional arrester is specified instead of an ESE terminal. The copper rod carries a centre spike and angled side spikes from a brass hub, and connects through the down conductor to its own earth pit.",
    features: ["Copper rod with brass hub", "With or without a base plate", "Pairs with the Ash LA Base Support Insulator and Ash electrodes"],
    tables: [{ title: "Specification", head: ["Attribute", "Value"], rows: [["Type", "Passive lightning arrester, multi-spike"], ["Material", "Brass and copper"], ["Size", "16 mm × 1150 mm"], ["Also supplied", "Single air termination rod, 15 mm terminal, 70 × 70 × 5 mm base plate"]] }],
  },
  {
    slug: "earthing-accessories", category: "accessories", name: "Ash Earthing Accessories", image: "4way",
    tag: "Clamps, flanges and insulators", summary: "Clamps, flanges and insulated supports for strip, pipe and arrester mounting.", ask: "Send the item names, quantities and your strip or pipe size.",
    itemsTitle: "All accessories", items: accessories,
  },
  {
    slug: "earthing-pit-chamber-cover", category: "accessories", name: "Ash HDPE Earth Pit Cover", image: "pitcovers", model: "Round, tall round and rectangular",
    tag: "Three shapes", summary: "Chamber and lid that sit over the earth pit, protect the terminal and keep it within reach for testing.", ask: "Send the shape and quantity: round, tall round or rectangular.",
    gallery: [{ src: pic("pitcovers"), label: "Three shapes" }, { src: pic("pitround"), label: "Round" }, { src: pic("pittall"), label: "Tall round, with cable opening" }, { src: pic("pitbox"), label: "Rectangular" }, { src: "/img/pit-section.webp", label: "Installed over the electrode" }],
    key: [["Material", "HDPE"], ["Shapes", "Round, tall round, rectangular"], ["Load", "5 tonne, foot traffic (round)"]],
    overview: "The chamber sits at ground level directly over the electrode, with the lid on top. It keeps soil and rain off the terminal and lifts off when the pit is tested.",
    features: ["Does not rust", "Lift-off lid for testing", "Opening for the earth strip or cable"],
    tables: [{ title: "Specification", head: ["Attribute", "Value"], rows: [["Material", "HDPE"], ["Shapes", "Round, tall round, rectangular"], ["Load capacity (round)", "5 tonne, foot-traffic rated"], ["Weight (round)", "About 5 kg"]] }],
  },
  {
    slug: "exothermic-welding-material", category: "accessories", name: "Ash Exothermic Welding Material", menu: "Exothermic welding", image: "exo/kit-packets", alt: "Ash graphite mould, handle clamp, welding powder packets and a finished joint",
    tag: "Moulds, powder and 31 joint types", summary: "Welds copper cable, rod and strip into one permanent joint, or onto steel. For earthing joints that will be buried and never opened.", ask: "Send the conductor sizes and the joint type, so that the mould matches.",
    meta: { description: "Ash® exothermic welding moulds, powder and 31 joint types for cable, rod, strip and steel. Find the joint by conductor and ask for a price." },
  },
];

/** Supplied on request; no pictures yet. */
export const onRequest = ["Copper earthing plate, 600 × 600 × 3 mm", "Copper and G.I. strip, 25×3, 25×6 and 50×6 mm", "G.I. test link", "Copper busbar", "Aluminium conductor"];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (id: CategoryId) => products.filter((p) => p.category === id);
export const image = pic;

const alongside: Record<CategoryId, string[]> = {
  earthing: ["earthing-pit-chamber-cover", "exothermic-welding-material"],
  lightning: ["chemical-earthing-electrode"],
  accessories: ["chemical-earthing-electrode", "copper-bonded-earth-rod"],
};

/** Four tiles: the rest of the group first, then parts used in the same installation. */
export const relatedTo = (p: Product) =>
  [...byCategory(p.category), ...alongside[p.category].map((s) => productBySlug(s)!)].filter((x) => x.slug !== p.slug).slice(0, 4);
