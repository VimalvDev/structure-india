import type { Metadata } from "next"
import { clients, type ClientSector } from "@/lib/site"
import { industries } from "@/lib/data/services"
import CtaBand from "@/components/shared/cta-band"
import DarkPageHero from "@/components/shared/dark-page-hero"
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
    t: "Independent Type Tests",
    d: "CPRI impulse test reports (70 kA), RDSO evaluations, IS 3043 compliance, and NF C 17-102 ESE certifications.",
  },
  {
    t: "Registered Credentials",
    d: "ISO 9001:2015 certified quality management, MSME (Udyam) and NSIC registrations for institutional procurement.",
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
    ["20+ yrs", "Pan-India supply track record"],
    [`${clients.length}+`, "Flagship PSU & enterprise clients"],
    [String(industries.length), "Critical infrastructure sectors"],
  ]

  return (
    <>
      <DarkPageHero
        crumb="Clients"
        eyebrow="Client Portfolio & Track Record"
        title="Trusted by India's critical"
        titleMuted="infrastructure and industry."
        intro={
          <p>
            Public sector utilities, defence establishments, railways, banking networks, telecom operators, and private
            manufacturers specify Ash earthing and lightning protection where electrical safety and uptime are
            non-negotiable.
          </p>
        }
        aside={
          <dl className="grid grid-cols-3">
            {metrics.map(([k, v]) => (
              <div key={v} className="flex flex-col border-l border-white/10 pl-4 first:border-l-0 first:pl-0 sm:pl-6">
                {/* dt first for valid <dl> grouping; `order` puts the figure on top */}
                <dt className="order-2 mt-2 text-xs leading-snug text-white/60 sm:text-sm">{v}</dt>
                <dd className="order-1 text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">{k}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* ── Client roster ── */}
      <section className="container-hero py-16 lg:py-20" aria-labelledby="roster-h">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Label>Selected Organisations</Label>
            <h2 id="roster-h" className="mt-5 text-[32px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px]">
              Organisations that have specified Ash
            </h2>
          </Reveal>
          <ClientRoster />
        </div>
        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-ink-faint">
          All trademarks and logos belong to their respective owners and are displayed solely to reflect historical
          supply and installation experience.
        </p>
      </section>

      {/* ── Tender & qualification readiness: full-bleed dark band ── */}
      <section className="bg-night py-20 text-white lg:py-24">
        <div className="container-hero">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Label dark>Procurement & Tender Support</Label>
              <h2 className="mt-5 text-[34px] leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[56px]">
                Built for technical evaluations <span className="text-dim-3">and institutional tenders.</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/65 lg:col-span-5">
              Whether you are preparing a PSU tender, EPC vendor empanelment, or corporate technical bid, our team
              provides complete compliance and past-performance documentation promptly.
            </p>
          </Reveal>

          <Stagger as="ol" className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {credentials.map((c, i) => (
              <StaggerItem as="li" key={c.t} className="flex flex-col rounded-2xl bg-[#141414] p-6">
                <span className="font-mono text-sm tabular-nums text-ash-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-lg font-medium text-white">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{c.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Sector matrix ── */}
      <section className="container-hero py-16 lg:py-20" aria-labelledby="sectors-h">
        <Reveal>
          <Label>Sector Expertise</Label>
          <h2 id="sectors-h" className="mt-5 text-[32px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px]">
            Where Ash systems <span className="text-ink-quiet">are deployed.</span>
          </h2>
        </Reveal>
        <Stagger as="ol" className="mt-12 border-b border-black/10">
          {industries.map((ind, i) => (
            <StaggerItem
              as="li"
              key={ind.name}
              className="grid grid-cols-1 items-baseline gap-2 border-t border-black/10 py-6 md:grid-cols-12 md:gap-4"
            >
              <span className="font-mono text-[13px] tabular-nums text-ink-faint md:col-span-1">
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
        eyebrow="Tender & Reference Desk"
        title="Need credentials or references"
        titleMuted="for a technical bid?"
        body="Share your tender reference, sector, or vendor-registration requirements. Our team provides relevant past-supply records, test certificates, and datasheets—typically within one business day."
        action={{ label: "Request credentials", href: "/contact?inquiry=tender" }}
      />
    </>
  )
}
