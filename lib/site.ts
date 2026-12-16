/**
 * Single source of truth for company details used across the site.
 * Anything marked TODO should be verified by the company before launch.
 */
export const site = {
  brand: "Ash",
  company: "Structure India",
  tagline: "Earthing & Lightning Protection Systems",
  founded: 2005,
  domain: "https://ashelectrode.com",
  address: {
    lines: [
      "547–548, 5th Floor, Cloud 9 Corporate Tower",
      "Sector-1, Vaishali, Ghaziabad",
      "Uttar Pradesh 201010, India",
    ],
    short: "Vaishali, Ghaziabad (UP)",
    works: ["342/10, Pandav Nagar", "B.S. Road Industrial Area, Ghaziabad", "Uttar Pradesh 201001, India"],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Cloud+9+Corporate+Tower+Sector+1+Vaishali+Ghaziabad",
  },
  phones: [
    { label: "Office", display: "+91 120 424 0615", href: "tel:+911204240615" },
    { label: "Mobile", display: "+91 98685 25835", href: "tel:+919868525835" },
    { label: "Mobile", display: "+91 98685 25836", href: "tel:+919868525836" },
  ],
  // TODO: confirm this is still the current address (sourced from an older letterhead)
  email: "structureindia_delhi@rediffmail.com",
  hours: "Mon – Sat, 10:00 am – 6:00 pm IST",
} as const

export const yearsInBusiness = new Date().getFullYear() - site.founded

/** The one list of top-level routes: desktop bar and mobile drawer both render it. */
export const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
  { label: "Certifications", href: "/certifications" },
  { label: "About", href: "/about" },
  { label: "Technical", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const

/**
 * `sector` must be one of the names in `industries` (lib/data/services.ts) so /clients counts match.
 * Logos are the originals in /public/logo with their transparent padding trimmed (public/logo/trimmed), so
 * object-contain sizes every mark by its artwork, not by a mostly empty square canvas.
 * The Army, Air Force and Railways crests are detailed and read faintly at ~40px; simplified marks are listed in
 * IMAGES_NEEDED.md.
 */
export const clients = [
  { name: "NTPC", logo: "/logo/trimmed/ntpc.png", sector: "Power & Substations" },
  { name: "BHEL", logo: "/logo/trimmed/bhel.png", sector: "Power & Substations" },
  { name: "GAIL", logo: "/logo/trimmed/gail.png", sector: "Oil, Gas & Chemicals" },
  { name: "Indian Railways", logo: "/logo/trimmed/indian-railways.png", sector: "Railways" },
  { name: "Indian Army", logo: "/logo/trimmed/indian-army.png", sector: "Defence" },
  { name: "Indian Air Force", logo: "/logo/trimmed/indian-air-force.png", sector: "Defence" },
  { name: "State Bank of India", logo: "/logo/trimmed/sbi.png", sector: "Banking" },
  { name: "BSNL", logo: "/logo/trimmed/bsnl.png", sector: "Telecom Towers" },
  { name: "Vodafone", logo: "/logo/trimmed/vodafone.png", sector: "Telecom Towers" },
  { name: "Sify", logo: "/logo/trimmed/sify.png", sector: "Data Centres & IT" },
  { name: "HCL", logo: "/logo/trimmed/hcl.png", sector: "Data Centres & IT" },
  { name: "Tata", logo: "/logo/trimmed/tata.png", sector: "Factories & Commercial" },
  { name: "Asian Paints", logo: "/logo/trimmed/asian-paints.png", sector: "Factories & Commercial" },
  { name: "Hero", logo: "/logo/trimmed/hero.png", sector: "Factories & Commercial" },
  { name: "Videocon", logo: "/logo/trimmed/videocon.png", sector: "Factories & Commercial" },
] as const

export type Client = (typeof clients)[number]
export type ClientSector = Client["sector"]

/**
 * Registrations & test reports. Only list what the company can produce a copy of.
 * TODO: add ISO 14001 / ISO 45001 here only once certificates are confirmed.
 */
/** Verified certifications & registrations. `doc` is the /contact?doc= slug; `docLabel` the subject it pre-fills. */
export const credentials = [
  {
    kind: "Quality management",
    code: "ISO 9001:2015",
    title: "Quality Management System · IAF / EGAC Accredited",
    body: "Manufacturing and supply of Ash® chemical earthing electrodes, backfill compounds, and lightning protection systems under an independently audited quality system (Royal Assessments Pvt. Ltd.).",
    meta: "Cert: E20260141596 · Valid Jan 2029",
    doc: "ISO-9001-2015",
    docLabel: "ISO 9001:2015 Certificate",
  },
  {
    kind: "Environmental",
    code: "ISO 14001:2015",
    title: "Environmental Management System",
    body: "Certified environmental controls across raw-material sourcing, non-soluble mineral backfill production, and manufacturing operations at our Ghaziabad works.",
    meta: "Cert: US-MEIA-26-2727463 · Valid Jan 2029",
    doc: "ISO-14001-2015",
    docLabel: "ISO 14001:2015 Certificate",
  },
  {
    kind: "Occupational safety",
    code: "ISO 45001:2018",
    title: "Occupational Health & Safety (OHSMS)",
    body: "Documented workplace safety and field-execution health standards across factory production and pan-India turnkey installation sites.",
    meta: "Cert: US-MSRE-26-2727465 · Valid Jan 2029",
    doc: "ISO-45001-2018",
    docLabel: "ISO 45001:2018 Certificate",
  },
  {
    kind: "Product compliance",
    code: "CE Compliance",
    title: "Low Voltage Directive 2014/35/EU",
    body: "Product technical-file compliance covering Ash® earthing electrodes, earth enhancement backfill compounds, lightning protection systems, and SPDs.",
    meta: "Cert: US-MSUE-26-2727462 · Valid Jan 2029",
    doc: "CE-Compliance",
    docLabel: "CE Compliance Certificate",
  },
  {
    kind: "Substance safety",
    code: "RoHS Compliant",
    title: "EU Directive 2011/65/EU",
    body: "Verified compliance with restricted hazardous substance limits (lead, mercury, cadmium, hexavalent chromium) across earthing and lightning hardware.",
    meta: "Cert: US-MUIN-26-2727464 · Valid Jan 2029",
    doc: "RoHS-Compliance",
    docLabel: "RoHS Compliance Certificate",
  },
  {
    kind: "Govt. registration",
    code: "MSME Udyam & ZED",
    title: "Ministry of MSME, Govt. of India",
    body: "Registered MSME enterprise eligible for public-procurement preferences, backed by the Ministry of MSME Sustainable (ZED — Zero Defect, Zero Effect) pledge.",
    meta: "Registered MSME · ZED Pledge",
    doc: "MSME-Udyam-ZED",
    docLabel: "MSME Udyam & ZED Registration",
  },
  {
    kind: "Public procurement",
    code: "NSIC Registered",
    title: "National Small Industries Corporation",
    body: "Registered under the NSIC Government Purchase Programme supporting institutional empanelment, PSU bidding, and government tender participation.",
    meta: "Govt. Purchase & Tender Eligible",
    doc: "NSIC-Registration",
    docLabel: "NSIC Registration Certificate",
  },
  {
    kind: "Trade registration",
    code: "Import / Export (IEC)",
    title: "Directorate General of Foreign Trade (DGFT)",
    body: "Registered Importer-Exporter Code enabling direct international procurement of specialised components and cross-border export supply.",
    meta: "DGFT Registered · Export Ready",
    doc: "Import-Export-IEC",
    docLabel: "Import / Export Code (IEC) Certificate",
  },
] as const

/** Third-party lab reports. NABL accreditation belongs to the partner labs, never to Structure India. */
export const labReports = [
  {
    code: "Copper Purity & Flats Verification",
    body: "Electrolytic copper flats (25×6 mm, 50×6 mm) verified at 99%+ copper purity through ISO-accredited metallurgical testing (Sai Metal).",
    meta: "99%+ Cu · ISO-Accredited Lab",
    cta: "Request report",
    doc: "Copper-Purity-Test-Report",
    docLabel: "Copper Purity Test Report",
  },
  {
    code: "Lightning Arrester (LA / ESE) Test Reports",
    body: "Electrical performance and compliance verification reports for Ash® Stormflash ESE air terminals and lightning protection assemblies.",
    meta: "Product Compliance Reports",
    cta: "Request report",
    doc: "Lightning-Arrester-Test-Report",
    docLabel: "Lightning Arrester Test Report",
  },
  {
    code: "G.I. & Copper Strips / Electrodes Reports",
    body: "Material composition, coating, dimensional, and conductivity verification reports for Ash® chemical earthing electrodes, copper-bonded rods, and G.I./copper earthing strips.",
    meta: "Batch & Material MTCs",
    cta: "Request report",
    doc: "Electrode-Strip-Test-Reports",
    docLabel: "Electrode & Strip Test Reports",
  },
  {
    code: "NABL-Accredited Third-Party Testing",
    body: "Independent product testing performed through NABL-accredited laboratories under ISO/IEC 17025:2017 (Indian Testing Laboratory Pvt. Ltd., Cert TC-15938).",
    meta: "ISO/IEC 17025 · NABL TC-15938",
    cta: "Request copy",
    doc: "NABL-Testing-Credentials",
    docLabel: "NABL Third-Party Testing Credentials",
  },
  {
    code: "NABL-Accredited Instrument Calibration",
    body: "Site earth-resistance and soil-resistivity meters calibrated through NABL-accredited calibration laboratories (AEC Calibration & Testing Labs, Cert CC-3307).",
    meta: "ISO/IEC 17025 · NABL CC-3307",
    cta: "Request copy",
    doc: "NABL-Calibration-Certificate",
    docLabel: "NABL Calibration Certificate",
  },
] as const

/** Every credential in one request, for vendor empanelment. */
export const compliancePack = { doc: "Complete-Vendor-Compliance-Pack", docLabel: "Complete Vendor Compliance Pack" } as const

/** Every slug /contact?doc= accepts. */
export const requestableDocs = [...credentials, ...labReports, compliancePack]
