/** Every phone number on the site and in the emails, in this order. The first is the one shown on its own (header, buttons, phone bar). */
export const phones = [
  { kind: "Mobile", label: "+91 98685 25835", href: "tel:+919868525835" },
  { kind: "Mobile", label: "+91 98685 25836", href: "tel:+919868525836" },
  { kind: "Office", label: "+91 120 424 0615", href: "tel:+911204240615" },
];

export const site = {
  name: "Structure India",
  brand: "Ash®",
  since: "2000",
  registered: "24 September 2005",
  url: "https://www.ashelectrode.com",
  /** Hostnames the contact form may be sent from. ashelectrode.com redirects to www (308, set in Vercel). */
  hosts: ["www.ashelectrode.com", "ashelectrode.com"],
  mobile: phones[0],
  email: "structureindia_delhi@rediffmail.com",
  hours: "Monday to Saturday, 10:00 am to 6:00 pm IST",
  corporateOffice: ["547–548, 5th Floor, Cloud 9 Corporate Tower", "Sector-1, Vaishali, Ghaziabad", "Uttar Pradesh 201010, India"],
  works: ["342/10, Pandav Nagar", "B.S. Road Industrial Area, Ghaziabad", "Uttar Pradesh 201003, India"],
};

/** Privacy policy and terms of use. Change the details here; both pages and the footer read them. */
export const legal = {
  updated: "29 December 2026",
  contact: { name: "Mr. Prashant Saxena", email: "structureindia_delhi@rediffmail.com", phone: phones[2] },
  keepEnquiries: "24 months",
  keepRecords: "for as long as the law requires",
  law: "the laws of India",
  courts: "Ghaziabad, Uttar Pradesh",
};

/** Who we are, what we sell, what we do, help, contact. Clients and certificates sit under About. */
export const company = [
  { label: "About us", href: "/about", text: "Who we are and where we work" },
  { label: "Clients", href: "/clients", text: "Who has used Ash" },
  { label: "Certificates", href: "/certifications", text: "CPRI, RDSO, ISO and lab reports" },
  { label: "Industries", href: "/industries", text: "What each kind of site needs" },
];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Technical guide", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

/**
 * One client per line. `full` is read by screen readers when the tile shows a short name.
 * `logo` is optional: [file in public/logo/clients without .png, width, height]. Without it the tile shows the name.
 */
export type Client = { name: string; full?: string; logo?: [file: string, w: number, h: number] };
export type ClientGroup = { group: string; clients: Client[] };

export const clientGroups: ClientGroup[] = [
  { group: "Power and energy", clients: [
    { name: "BHEL", full: "Bharat Heavy Electricals Limited", logo: ["bhel", 236, 207] },
    { name: "HPCL", full: "Hindustan Petroleum Corporation Limited", logo: ["hpcl", 403, 70] },
    { name: "NPCIL", full: "Nuclear Power Corporation of India Limited", logo: ["npcil", 474, 97] },
    { name: "NTPC", full: "NTPC Limited", logo: ["ntpc", 255, 123] },
    { name: "GAIL", full: "GAIL (India) Limited", logo: ["gail", 249, 176] },
  ] },
  { group: "Defence, research and railways", clients: [
    { name: "BEL", full: "Bharat Electronics Limited", logo: ["bel", 330, 89] },
    { name: "BARC", full: "Bhabha Atomic Research Centre", logo: ["barc", 469, 480] },
    { name: "Indian Army" },
    { name: "Indian Air Force" },
    { name: "Indian Railways" },
  ] },
  { group: "Telecom and IT", clients: [
    { name: "BSNL", full: "Bharat Sanchar Nigam Limited", logo: ["bsnl", 720, 322] },
    { name: "STPI", full: "Software Technology Parks of India" },
    { name: "Vodafone", logo: ["vodafone", 256, 205] },
    { name: "Sify", logo: ["sify", 259, 135] },
    { name: "HCL", logo: ["hcl", 256, 41] },
  ] },
  { group: "Steel, banking and industry", clients: [
    { name: "SAIL", full: "Steel Authority of India Limited", logo: ["sail", 321, 337] },
    { name: "State Bank of India", logo: ["sbi", 258, 91] },
    { name: "Tata", logo: ["tata", 549, 480] },
    { name: "Asian Paints", logo: ["asian-paints", 468, 85] },
    { name: "Videocon", logo: ["videocon", 260, 150] },
  ] },
];

/** Selected government and PSU orders, newest first: [year, client, supplied]. Earthing and lightning protection only; one line per order. No prices, order numbers or names of officers. */
export const orders: [string, string, string][] = [
  ["2026", "Bharat Electronics Limited (BEL)", "Ash Stormflash 60"],
  ["2026", "Ministry of Defence", "Ash earthing, 15 sets"],
  ["2026", "BHEL, Rudrapur", "Ash Stormflash arrester"],
  ["2025", "Indian Army", "Ash Stormflash 60 with earthing, mast and installation"],
  ["2024", "SAIL, Chandrapur Ferro Alloy Plant", "Ash Stormflash 60, 8 nos"],
  ["2024", "BSNL, Hassan (Karnataka)", "Earthing and lightning arrester work at telecom sites"],
  ["2024", "Nuclear Power Corporation of India (NPCIL)", "Ash Stormflash arresters, 15 nos"],
  ["2023", "Software Technology Parks of India (STPI), Chennai", "Ash Stormflash 60"],
  ["2023", "Hindustan Petroleum (HPCL), Pune", "G.I. earthing strip 50×6 mm, 3,800 running metres"],
  ["2023", "Bhabha Atomic Research Centre (BARC)", "Ash Stormflash 60"],
  ["2022", "Indian Air Force", "Ash ESE lightning arrester"],
  ["2021", "BHEL, Rudrapur", "Ash Stormflash 60, 10 nos"],
];

/** Where Ash earthing is used. */
export const uses = [
  { icon: "tower", name: "Mobile and communication towers" },
  { icon: "pole", name: "Transmission and distribution" },
  { icon: "plug", name: "Substations and D.G. sets" },
  { icon: "zap", name: "Transformer neutral and body earthing" },
  { icon: "storm", name: "Active and passive lightning arresters" },
  { icon: "cable", name: "Body earthing of equipment" },
  { icon: "chip", name: "Microprocessor-based equipment" },
  { icon: "factory", name: "Manufacturing industries" },
  { icon: "fuel", name: "Oil refineries and petrol pumps" },
  { icon: "water", name: "Water treatment plants, ETPs and boilers" },
  { icon: "food", name: "Food processing plants" },
  { icon: "flame", name: "Heavy furnaces" },
  { icon: "building", name: "Commercial and residential complexes, malls" },
] as const;

export const orderSteps = [
  { name: "Send your list", text: "Item names and quantities, a BOQ, or just the site details if you are not sure what you need." },
  { name: "Get the price", text: "We check the models against your site details and send a written quotation, usually within one business day." },
  { name: "We dispatch", text: "Material leaves our Ghaziabad works with its test certificates." },
  { name: "Fit it, or have us fit it", text: "Your crew follows our installation steps, or our team installs and tests every pit." },
];

export const certificates = [
  { name: "CPRI", kind: "Central Power Research Institute, Bhopal", text: "Ash electrode tested and certified. Lightning arrester impulse current tested at 70 kA (8/20 µs).", ref: "On request", valid: "" },
  { name: "RDSO", kind: "Research Designs and Standards Organisation, Lucknow", text: "Ash electrode tested and certified.", ref: "On request", valid: "" },
  { name: "DMRC", kind: "Delhi Metro Rail Corporation", text: "Vendor approval.", ref: "On request", valid: "" },
  { name: "ISO 9001:2015", kind: "Quality management system", text: "Manufacture and supply of Ash chemical earthing electrodes, backfill compounds and lightning protection systems. Audited by Royal Assessments Pvt. Ltd., IAF / EGAC accredited.", ref: "E20260141596", valid: "January 2029" },
  { name: "ISO 14001:2015", kind: "Environmental management system", text: "Raw-material sourcing, mineral backfill production and manufacturing at the Ghaziabad works.", ref: "US-MEIA-26-2727463", valid: "January 2029" },
  { name: "ISO 45001:2018", kind: "Occupational health and safety", text: "Factory production and installation sites across India.", ref: "US-MSRE-26-2727465", valid: "January 2029" },
  { name: "CE", kind: "Low Voltage Directive 2014/35/EU", text: "Technical-file compliance for earthing electrodes, backfill compounds, lightning protection systems and SPDs.", ref: "US-MSUE-26-2727462", valid: "January 2029" },
  { name: "RoHS", kind: "EU Directive 2011/65/EU", text: "Limits on lead, mercury, cadmium and hexavalent chromium across earthing and lightning hardware.", ref: "US-MUIN-26-2727464", valid: "January 2029" },
  { name: "MSME Udyam and ZED", kind: "Ministry of MSME, Government of India", text: "Registered enterprise. ZED pledge taken.", ref: "On request", valid: "" },
  { name: "NSIC", kind: "National Small Industries Corporation", text: "Government Purchase Enlistment Certificate for 12 items, valid up to 12 July 2027.", ref: "On request", valid: "" },
  { name: "Import Export Code", kind: "Directorate General of Foreign Trade", text: "Registered for direct procurement of components and for export supply.", ref: "On request", valid: "" },
];

export const labReports = [
  { name: "Copper purity and flats", text: "Copper flats, 25×6 mm and 50×6 mm, verified at 99%+ copper by metallurgical testing.", lab: "Sai Metal, ISO-accredited laboratory" },
  { name: "ESE and lightning arrester reports", text: "Electrical performance and compliance reports for Ash Stormflash air terminals and assemblies.", lab: "Product compliance reports" },
  { name: "Strips and electrodes", text: "Composition, coating, dimensional and conductivity reports for electrodes, copper bonded rods and strips.", lab: "Batch material test certificates" },
  { name: "Third-party product testing", text: "Independent testing under ISO/IEC 17025:2017.", lab: "Indian Testing Laboratory Pvt. Ltd., NABL TC-15938" },
  { name: "Instrument calibration", text: "Site earth-resistance and soil-resistivity meters calibrated to ISO/IEC 17025.", lab: "AEC Calibration & Testing Labs, NABL CC-3307" },
];

export const standards = [
  { code: "IS 3043:2018", text: "Code of practice for earthing", body: "BIS, India" },
  { code: "NF C 17-102 (2011)", text: "Early Streamer Emission lightning protection", body: "AFNOR, France" },
  { code: "UNE 21186:2011", text: "Lightning protection with ESE air terminals", body: "UNE, Spain" },
  { code: "IS/IEC 62305", text: "Lightning risk assessment and protection", body: "BIS, India and IEC" },
  { code: "IEC 60364", text: "Low-voltage electrical installations", body: "IEC" },
];

export const services = [
  { slug: "soil-testing", name: "Soil resistivity testing", short: "Wenner four-pin survey at several spacings, before any design is fixed.",
    text: "We push four pins into the ground in a line and measure how strongly the soil resists current at different depths. Moist clay may read about 100 Ω·m and dry sand about 1,000 Ω·m. That difference decides how many pits you need.",
    gets: ["Multi-depth soil resistivity report", "Soil profile: clay, sand, rock or fill", "Recommended electrode, depth and pit count"] },
  { slug: "design", name: "Earthing system design", short: "Electrode count, pit spacing and conductor sizing to IS 3043.",
    text: "We take the soil reading, your fault current and the resistance you must reach, and work out the number of pits, their depth and spacing, and the strip size. The design follows IS 3043.",
    gets: ["Earth pit layout drawing for the site", "BOQ for electrodes, strip and conductor", "Calculated resistance per pit and for the grid"] },
  { slug: "installation", name: "Supply and installation", short: "Boring, electrode placement, backfill and termination by our own crews.",
    text: "Our own team bores a 6 to 8 inch pit, stands the electrode upright, packs it with backfill compound mixed with water, and connects the copper or G.I. strip. Joints are bolted, or exothermic welded where your specification asks for it.",
    gets: ["Complete pits with the chamber cover on top", "Copper or G.I. conductor laid and terminated", "Exothermic or bolted joints, as specified"] },
  { slug: "lightning-protection", name: "Lightning protection", short: "ESE terminals to NF C 17-102, or a conventional mesh to IS/IEC 62305.",
    text: "We assess risk from the building's height, footprint and exposure, then design with either Ash Stormflash ESE terminals to NF C 17-102 or a conventional mesh to IS/IEC 62305, with dedicated earth pits and strike counters.",
    gets: ["Risk assessment and protection-radius study", "Mast, air terminal and down conductor installed", "Dedicated earth pits and flash counter"] },
  { slug: "testing-amc", name: "Testing and AMC", short: "Certified readings at handover, then checks before and after the monsoon.",
    text: "Every installed pit is tested with calibrated instruments at handover. Under an annual maintenance contract, our engineers check resistance and joints before and after the monsoon and issue a report. We also test existing earth pits and correct those with high resistance.",
    gets: ["Earth resistance certificate for each pit", "Handover file for statutory and safety audits", "Pre- and post-monsoon test reports", "Readings before and after correction"] },
];

export const faqs = [
  { q: "What makes a chemical earthing system maintenance free?", a: "Pits packed with salt and charcoal need regular watering, and the salt corrodes the electrode, so they are usually re-dug within three to four years. An Ash chemical electrode sits inside a non-soluble mineral compound and never touches the native soil, so there is nothing to recharge. We still recommend checking the resistance once a year." },
  { q: "How do we choose between a G.I. electrode, a copper electrode and a copper bonded rod?", a: "The choice depends on soil resistivity, prospective fault current and how critical the load is. Ash-19 is used for LT, and Ash-39 for HT and lightning arrester earthing. Ash-50 and Ash-60 are copper, for sites where only copper is allowed. Copper bonded rods suit hard or rocky ground. Send us the site details and we will recommend one in writing." },
  { q: "How is the number of earth pits decided?", a: "It is calculated from the target resistance and the measured soil resistivity. One 3 m electrode may be enough in moist clay. Sandy or rocky ground usually needs two or more electrodes connected as a grid. Every turnkey design starts with a Wenner four-pin survey on site." },
  { q: "Can the earthing move with the equipment?", a: "Yes. The Ash Mobile Earthing Kit has a 1 m electrode that is fitted beside the generator or vehicle, then taken out and used again at the next place.", link: "Ash Mobile Earthing Kit", href: "/products/mobile-earthing-kit" },
  { q: "Can we order only the material?", a: "Yes. Send the item names and quantities and we will quote for supply. If you want it installed, our own team does the boring, fitting and testing, and the price covers both." },
  { q: "Do you supply government departments and PSUs?", a: "Yes. BHEL, SAIL, BEL, HPCL, NPCIL and BARC have ordered from us. We are registered with MSME (Udyam) and NSIC, and test certificates go with the material.", link: "BHEL, SAIL, BEL, HPCL, NPCIL and BARC" },
  { q: "How does an ESE terminal differ from a conventional Franklin rod?", a: "An Early Streamer Emission terminal launches its upward leader earlier than a plain rod and so intercepts strikes over a larger area. One Ash Stormflash 60 on a 5 m mast gives a protection radius of up to 107 m at Level IV under NF C 17-102 (2011), which reduces the number of terminals and down conductors." },
  { q: "Which parts of India do you cover?", a: "All of India: north, south, east and west. Material leaves our works in Ghaziabad, and our own team travels to the site when you order installation. See selected orders.", link: "selected orders" },
];

/** /talk-to-our-engineers. The help rows are also the choices in its form. */
export const engineerHelp: [string, string][] = [
  ["Number of earth pits", "We work it out from the soil, the connected load and the resistance you must reach."],
  ["High reading on an existing pit", "We tell you whether to treat the soil, add a pit or replace the electrode."],
  ["Lightning arrester position", "We check the radius against the size and height of the building."],
  ["Exothermic joints", "We match the mould and powder to your conductors."],
  ["Documents for approval", "We send the datasheets and test reports your consultant asks for."],
];
export const engineerForm = {
  help: [...engineerHelp.map(([h]) => h), "Something else"],
  soil: ["Clay", "Black cotton", "Sandy", "Rocky", "Not sure"],
  time: ["10 am to 1 pm", "1 pm to 4 pm", "4 pm to 6 pm", "Any time"],
  /** Drawings and BOQs: checked in the browser and again in /api/contact. */
  files: { max: 3, bytes: 4 * 1024 * 1024, ext: ["pdf", "jpg", "jpeg", "png", "xls", "xlsx"], label: "PDF, JPG, PNG or Excel, up to 3 files, 4 MB in total" },
} as const;
export const keepReady = ["Location and type of soil", "Load, transformer or DG size", "Resistance to be reached", "Height and size of the building, for lightning protection", "Drawing or BOQ, if you have one"];

const P = (slug: string) => `/products/${slug}`;
/** /industries and the home page rows. `products` joined with ", " reads as one line; a part with a link points to its page. Targets are the values on /resources. */
export const industries: { id: string; name: string; needs: string; target: string; products: [string, string?][]; clients: string }[] = [
  { id: "telecom-and-data-centres", name: "Telecom and data centres", needs: "Towers, shelters, DG sets, server rooms and ATMs", target: "1 Ω",
    products: [["Ash-39, Ash-50 and Ash-60 electrodes", P("chemical-earthing-electrode")], ["Ash Stormflash arresters", "/products#lightning"], ["flash counter", P("lightning-flash-counter")]], clients: "BSNL, Airtel, Vodafone, Idea, GTL, Sify" },
  { id: "power-and-substations", name: "Power and substations", needs: "Transformer neutral and body, switchyard grid, line towers", target: "1 Ω for large substations, 2 Ω for 33 kV and 11 kV, 5 Ω for distribution transformer neutral",
    products: [["Ash-39 and Ash-60 electrodes", P("chemical-earthing-electrode")], ["exothermic joints", P("exothermic-welding-material")], ["copper and G.I. strip"]], clients: "NTPC, BHEL, UPPCL, BSES" },
  { id: "railways-and-metro", name: "Railways and metro", needs: "Signalling, relay rooms, stations and equipment rooms", target: "1 Ω for sensitive electronics",
    products: [["Ash gel electrodes", P("chemical-earthing-electrode")], ["copper bonded rods", P("copper-bonded-earth-rod")], ["pit covers", P("earthing-pit-chamber-cover")]], clients: "Indian Railways, Delhi Metro Rail Corporation" },
  { id: "oil-and-gas", name: "Oil and gas", needs: "Tanks, pipelines, pump houses and fuel stations", target: "10 Ω for lightning protection",
    products: [["Ash Stormflash arresters", "/products#lightning"], ["copper bonded rods", P("copper-bonded-earth-rod")], ["exothermic joints", P("exothermic-welding-material")]], clients: "ONGC, Indian Oil, HPCL" },
  { id: "steel-cement-and-factories", name: "Steel, cement and factories", needs: "Motors, panels, DG sets, chimneys and sheds", target: "1 Ω for sensitive electronics, 10 Ω for lightning protection",
    products: [["Ash-19 and Ash-39 electrodes", P("chemical-earthing-electrode")], ["G.I. strip"], ["arresters", "/products#lightning"]], clients: "SAIL, Star Cement, Shree Cement, Maruti Suzuki" },
  { id: "buildings-banks-and-hospitals", name: "Buildings, banks and hospitals", needs: "Main panel, lifts, DG sets, medical equipment and roof", target: "1 Ω for sensitive electronics, 10 Ω for lightning protection",
    products: [["Ash-19 electrode", P("chemical-earthing-electrode")], ["passive arrester", P("passive-lightning-arrester")], ["Ash Stormflash 15", P("stormflash-15-ese-air-terminal")], ["pit covers", P("earthing-pit-chamber-cover")]], clients: "State Bank of India, Punjab National Bank, Bank of Baroda" },
];
