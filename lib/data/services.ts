export interface Service {
  id: string
  title: string
  summary: string
  detail: string
  deliverables: string[]
}

export const services: Service[] = [
  {
    id: "soil-testing",
    title: "Soil Resistivity Testing",
    summary: "Wenner four-pin measurements on site before any design is fixed.",
    detail:
      "Soil resistivity decides how many electrodes you need and how deep they go. We survey the site with a four-pin earth tester, take readings at multiple spacings and directions, and record the moisture and soil type at each location.",
    deliverables: [
      "Resistivity readings at multiple probe spacings",
      "Soil profile notes (clay, sand, rock, fill)",
      "Recommended electrode type and depth",
    ],
  },
  {
    id: "design",
    title: "Earthing System Design",
    summary: "Electrode count, layout and conductor sizing to reach the target resistance.",
    detail:
      "Using the measured resistivity and the fault level of your installation, we calculate the number of electrodes, their spacing and the conductor sizes needed — in line with IS 3043 — and mark the pit locations on your site layout.",
    deliverables: [
      "Pit layout drawing",
      "Electrode and conductor schedule",
      "Expected resistance per pit and combined",
    ],
  },
  {
    id: "installation",
    title: "Supply & Installation",
    summary: "Our own crews bore, install, backfill and connect — no sub-letting.",
    detail:
      "We bore the pits, set the electrodes, backfill with Ash compound, fix chamber covers and test links, and connect to your equipment with copper or G.I. strip. Exothermic welding is used where a permanent, low-resistance joint is specified.",
    deliverables: [
      "Complete pit installation with chamber cover",
      "Strip / conductor laying and termination",
      "Exothermic or bolted joints as specified",
    ],
  },
  {
    id: "lightning",
    title: "Lightning Protection Systems",
    summary: "Risk assessment, ESE or conventional air terminals, down conductors and earth termination.",
    detail:
      "We assess the structure's height, footprint and exposure, select the protection level, and position Stormflash ESE terminals or a conventional mesh to cover the whole area. Down conductors are routed to dedicated earth pits, with a flash counter fitted where a strike record is required.",
    deliverables: [
      "Protection level and radius calculation",
      "Mast, air terminal and down-conductor installation",
      "Dedicated lightning earth pits and flash counter",
    ],
  },
  {
    id: "amc",
    title: "Testing, Commissioning & AMC",
    summary: "Earth resistance tests at handover and on a fixed schedule after.",
    detail:
      "Every pit is tested at handover and the readings documented. Under an annual maintenance contract we return at agreed intervals — typically before and after the monsoon — to re-test, check joints and report any change.",
    deliverables: [
      "Earth resistance test report per pit",
      "Handover documentation for audits",
      "Scheduled re-testing under AMC",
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
