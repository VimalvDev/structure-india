import type { Metadata } from "next"
import { clients, type ClientSector } from "@/lib/site"
import { industries } from "@/lib/data/services"
import CtaBand from "@/components/shared/cta-band"
import PageHeader from "@/components/shared/page-header"
import ClientRoster from "@/components/clients/client-roster"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Clients — PSU, Defence, Railways & Enterprise Track Record",
  description:
    "Ash earthing and lightning protection has been specified by NTPC, BHEL, GAIL, Indian Railways, the Indian Army and Air Force, SBI, BSNL and leading private manufacturers. Tender credentials and references available on request.",
}

const credentials = [
  {
    t: "Supply History & References",
    d: "Comparable project records, past purchase order summaries, and client references shared on formal request.",
  },
  {
    t: "Independent Lab Verification",
    d: "NABL-accredited (ISO/IEC 17025) third-party testing, calibrated site instrumentation, and batch material reports for copper flats (99%+ Cu), LA assemblies, and earthing strips.",
  },
  {
    t: "Registered Credentials",
    d: "ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, CE, RoHS, MSME (Udyam & ZED), NSIC, and Import/Export (IEC) registrations for institutional procurement.",
  },
  {
    t: "Technical Bid Assistance",
    d: "Prompt BOQ review, system architecture recommendations, datasheets, and compliance matrices for tender submissions.",
  },
]

// Application scope per sector. Typed over every client sector, so a new sector without copy fails the build.
const scope: Record<ClientSector, string> = {
  "Power & Substations": "Transformer neutral, switchyard grid and substation earthing engineered for high fault-current dissipation.",
  "Telecom Towers": "Tower, shelter and BTS earthing with coordinated lightning protection for unmanned sites.",
  "Data Centres & IT": "Low-impedance clean earth for UPS systems, server halls and sensitive electronic equipment.",
  Railways: "Signalling, station and traction-side equipment earthing to railway specifications.",
  Defence: "Earthing and lightning protection for operational installations, stores and field establishments.",
  Banking: "Branch, ATM and data-room earthing protecting UPS and network infrastructure.",
  "Oil, Gas & Chemicals": "Static dissipation and lightning protection for hazardous and process areas.",
  "Factories & Commercial": "Panel, machinery and high-rise earthing for manufacturing plants and commercial towers.",
}

export default function ClientsPage() {
  const metrics = [
    ["20+ yrs", "Pan-India supply record"],
    [`${clients.length}+`, "PSU & enterprise clients"],
    [String(industries.length).padStart(2, "0"), "Infrastructure sectors"],
  ]

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Clients" }]}
        eyebrow="Client portfolio · PSU · Defence · Railways · Enterprise"
        title="Specified across India's critical infrastructure."
        intro="Public sector utilities, defence establishments, railways, banking networks, telecom operators, and private manufacturers specify Ash® earthing and lightning protection where electrical safety and uptime are non-negotiable."
      >
        <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-black/10 border-t border-black/10 pt-6">
          {metrics.map(([k, v]) => (
            <div key={v} className="flex flex-col px-4 first:pl-0">
              {/* dt first for valid <dl> grouping; `order` puts the figure on top */}
              <dt className="order-2 mt-1 font-mono text-[11px] uppercase leading-snug tracking-[0.1em] text-black/45">{v}</dt>
              <dd className="order-1 text-2xl font-semibold tabular-nums tracking-tight text-ink sm:text-3xl">{k}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* ── Client roster: open logo wall ── */}
      <section className="container-site py-16 lg:py-20" aria-labelledby="roster-h">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Label>01 // Selected organisations</Label>
            <h2 id="roster-h" className="mt-5 text-[28px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[36px]">
              Organisations that have specified Ash®.
            </h2>
          </Reveal>
          <ClientRoster />
        </div>
        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-ink-faint">
          All trademarks and logos belong to their respective owners and are displayed solely to reflect historical
          supply and installation experience.
        </p>
      </section>

      {/* ── Procurement & tender readiness: matte band, hairline grid ── */}
      <section className="bg-night py-20 text-white lg:py-28">
        <div className="container-site">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Label dark>02 // Procurement &amp; tender readiness</Label>
              <h2 className="mt-5 text-[34px] leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[56px]">
                Documentation prepared for institutional tenders.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/65 lg:col-span-5">
              For PSU tenders, GeM procurement, EPC vendor empanelment, or corporate technical bids, we provide complete
              compliance and past-performance documentation on request.
            </p>
          </Reveal>

          <Stagger as="ol" className="mt-14 grid divide-y divide-white/12 border-y border-white/12 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {credentials.map((c, i) => (
              <StaggerItem as="li" key={c.t} className="flex flex-col py-8 lg:px-6 lg:py-10 lg:first:pl-0 lg:last:pr-0">
                <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-white/45">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-lg font-medium text-white">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{c.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Sector matrix ── */}
      <section className="container-site py-20 lg:py-28" aria-labelledby="sectors-h">
        <Reveal>
          <Label>03 // Sector expertise</Label>
          <h2 id="sectors-h" className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
            Application scope by sector.
          </h2>
        </Reveal>
        <Stagger as="ol" className="mt-12 border-b border-black/10">
          {industries.map((ind, i) => (
            <StaggerItem
              as="li"
              key={ind.name}
              className="grid grid-cols-1 items-baseline gap-2 border-t border-black/10 py-6 md:grid-cols-12 md:gap-4"
            >
              <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-black/45 md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-medium text-ink md:col-span-3">{ind.name}</h3>
              <p className="text-[15px] leading-relaxed text-ink-muted md:col-span-7">
                {scope[ind.name as ClientSector] ?? ind.note}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaBand
        eyebrow="Tender & reference desk"
        title="Credentials or references"
        titleMuted="for a technical bid?"
        body="Share your tender reference, sector, or vendor-registration requirements. Our team provides relevant past-supply records, type-test certificates, and datasheets within one business day."
        action={{ label: "Request credentials", href: "/contact?inquiry=tender" }}
      />
    </>
  )
}
