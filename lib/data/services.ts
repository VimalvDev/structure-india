export interface Service {
  id: string
  title: string
  /** Quick-jump label on /services */
  short: string
  /** Method or standard shown as a pill next to the service number */
  standard: string
  summary: string
  detail: string
  deliverables: string[]
  /** Inline call to action; links to /contact?service=<id> */
  cta: string
  /** Inquiry type preselected on /contact. Must be one of INQUIRY_OPTIONS in components/forms/contact-form.tsx */
  inquiry: "Request a Quotation" | "AMC & Service Request"
}

export const services: Service[] = [
  {
    id: "soil-testing",
    title: "Soil Resistivity Testing",
    short: "Soil Survey",
    standard: "Wenner 4-Pin Method",
    cta: "Schedule a soil survey",
    inquiry: "Request a Quotation",
    summary: "Wenner four-pin measurements on site before any design is fixed.",
    detail:
      "Accurate soil data is the foundation of a compliant, cost-effective earthing system. Our engineers conduct on-site Wenner four-pin resistivity surveys across multiple probe spacings and orientations to map local strata and establish exact design parameters before procurement begins.",
    deliverables: [
      "Multi-depth soil resistivity test report",
      "Site soil profile assessment (clay, sand, rock, or fill)",
      "Recommended electrode specification, depth, and pit count",
    ],
  },
  {
    id: "design",
    title: "Earthing System Design",
    short: "System Design",
    standard: "IS 3043 Compliant",
    cta: "Request engineering design",
    inquiry: "Request a Quotation",
    summary: "Electrode count, layout and conductor sizing to reach the target resistance.",
    detail:
      "Using measured site resistivity and your installation's fault-current requirements, we engineer a complete earthing architecture aligned with IS 3043—optimizing electrode count, pit spacing, and conductor sizing to achieve target earth resistance reliably.",
    deliverables: [
      "Site-specific earth pit layout drawing",
      "Complete electrode, strip, and conductor BOQ schedule",
      "Calculated per-pit and grid resistance projections",
    ],
  },
  {
    id: "installation",
    title: "Turnkey Supply & Installation",
    short: "Installation",
    standard: "In-House EPC",
    cta: "Request an installation proposal",
    inquiry: "Request a Quotation",
    summary: "In-house field teams handle boring, installation, backfill and termination, with zero subcontracting.",
    detail:
      "Our trained field teams manage full on-site execution—precision boring, vertical electrode placement, dense Ash backfill slurry pouring, chamber installation, and copper or G.I. strip termination. Exothermic welding is deployed wherever permanent, corrosion-proof molecular joints are specified.",
    deliverables: [
      "Complete earth pit installation with heavy-duty chamber cover & test link",
      "Copper / G.I. conductor laying and equipment termination",
      "Exothermic welded or bolted joints as per project specifications",
    ],
  },
  {
    id: "lightning",
    title: "Lightning Protection Systems",
    short: "Lightning Protection",
    standard: "NF C 17-102 · IEC 62305",
    cta: "Plan lightning protection",
    inquiry: "Request a Quotation",
    summary:
      "Risk assessment, then Ash® Stormflash ESE terminals or Conventional Lightning Protection (CLP / Faraday mesh), down conductors and earth termination.",
    detail:
      "We perform structural risk assessments based on building height, footprint, and exposure level to engineer compliant protection—deploying either Ash® Stormflash Early Streamer Emission (ESE) terminals to NF C 17-102 or Conventional Lightning Protection (CLP) Faraday meshes to IEC 62305, complete with dedicated earth pits and strike counters.",
    deliverables: [
      "Lightning risk assessment and protection-radius study",
      "Mast, air terminal (ESE or CLP), and down-conductor installation",
      "Dedicated lightning earth pits and surge/flash counter integration",
    ],
  },
  {
    id: "amc",
    title: "Testing, Commissioning & AMC",
    short: "Testing & AMC",
    standard: "Audit & Lifecycle AMC",
    cta: "Schedule testing or AMC",
    inquiry: "AMC & Service Request",
    summary: "Earth resistance tests at handover and on a fixed schedule after.",
    detail:
      "Every installed earth pit undergoes calibrated testing at handover with complete audit documentation. Through our Annual Maintenance Contracts (AMC), our engineers conduct scheduled pre- and post-monsoon health checks—verifying earth resistance, inspecting joints, and issuing compliance reports.",
    deliverables: [
      "Calibrated earth resistance test certificate per pit",
      "Audit-ready handover dossier for statutory and safety inspections",
      "Scheduled pre- and post-monsoon AMC testing and health reports",
    ],
  },
]

export const industries = [
  { name: "Power & Substations", note: "Transformer neutral, substation grid and switchyard earthing" },
  { name: "Telecom Towers", note: "Tower and shelter earthing, lightning protection for BTS sites" },
  { name: "Data Centres & IT", note: "Clean earth for UPS, servers and sensitive electronics" },
  { name: "Railways", note: "Signalling, station and traction-side equipment earthing" },
  { name: "Defence", note: "Earthing and lightning protection for installations and stores" },
  { name: "Banking", note: "Branch and ATM earthing for UPS and network equipment" },
  { name: "Oil, Gas & Chemicals", note: "Static and lightning protection for hazardous areas" },
  { name: "Factories & Commercial", note: "Panels, machinery, high-rise and residential towers" },
]
