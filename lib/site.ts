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
  hours: "Mon – Sat, 9:30 am – 6:30 pm IST",
} as const

export const yearsInBusiness = new Date().getFullYear() - site.founded

export const mainNav = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Clients", href: "/clients" },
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
export const credentials = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    body: "Manufacturing and supply of earthing and lightning protection products are carried out under a certified quality management system.",
    kind: "Certification",
  },
  {
    code: "CPRI",
    title: "Central Power Research Institute",
    body: "Earthing electrodes and ESE air terminals type-tested at CPRI, Bhopal — including 70 kA (8/20 µs) impulse current testing of the Stormflash 60.",
    kind: "Test report",
  },
  {
    code: "RDSO",
    title: "Research Designs & Standards Organisation",
    body: "Gel earthing electrode tested at RDSO, Lucknow — the standards body of Indian Railways.",
    kind: "Test report",
  },
  {
    code: "NF C 17-102",
    title: "ESE lightning protection standard",
    body: "Stormflash ESE air terminals certified to NF C 17-102 (2011) and UNE 21186:2011.",
    kind: "Product standard",
  },
  {
    code: "MSME / Udyam",
    title: "Ministry of MSME, Govt. of India",
    body: "Registered micro, small & medium enterprise — eligible for MSME benefits in public procurement.",
    kind: "Registration",
  },
  {
    code: "NSIC",
    title: "National Small Industries Corporation",
    body: "NSIC registered for government purchase programmes and tender participation.",
    kind: "Registration",
  },
] as const
