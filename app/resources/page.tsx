import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import CtaBand from "@/components/shared/cta-band"
import PageHeader from "@/components/shared/page-header"
import SectionNav from "@/components/products/section-nav"
import FaqList from "@/components/shared/faq-list"
import PitDiagram from "@/components/shared/pit-diagram"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Technical Guide — Earthing & Lightning Protection Reference",
  description:
    "Engineering reference for earthing and lightning protection: target earth resistance values, typical Indian soil resistivity, fall-of-potential pit testing, governing standards (IS 3043, NF C 17-102, IEC 62305) and a glossary.",
}

const jump = [
  ["resistance", "Target Resistance"],
  ["soil", "Soil Resistivity"],
  ["testing", "Pit Testing"],
  ["standards", "Governing Standards"],
  ["glossary", "Glossary"],
  ["faq", "FAQ"],
]

const targets = [
  ["Generating stations", "≤ 0.5 Ω"],
  ["EHV / large substations", "≤ 1 Ω"],
  ["Data centres, telecom & sensitive electronics", "≤ 1 Ω"],
  ["33 kV & 11 kV substations", "≤ 2 Ω"],
  ["Distribution transformer neutral", "≤ 5 Ω"],
  ["Lightning protection earth termination", "≤ 10 Ω"],
]

const soils = [
  ["Wet organic soil, marshy ground", "≈ 10"],
  ["Moist clay or loam", "≈ 100"],
  ["Dry sandy or gravelly soil", "≈ 1,000"],
  ["Rock / bedrock", "≥ 10,000"],
]

const steps = [
  "Open the inspection chamber and remove the test link to isolate the electrode from the installation.",
  "Drive the current and potential probes in a straight line from the pit, at 100% and 62% of the test distance respectively.",
  "Measure on a calibrated earth tester using the fall-of-potential method; shift the potential probe either side to verify a stable reading.",
  "Reconnect and seal the test link with anti-corrosion compound, then log the reading with the date and prevailing weather.",
]

const standards = [
  ["IS 3043", "Code of practice for earthing governing electrode sizing, pit design, and target resistance in Indian installations."],
  ["NF C 17-102 (2011)", "French/international standard for Early Streamer Emission (ESE) lightning protection systems and protection-radius calculations."],
  ["IEC 62305", "International framework for lightning risk assessment and Conventional Lightning Protection (CLP) mesh design."],
  ["NABL Lab Verified (ISO/IEC 17025)", "Product testing and field-meter calibration conducted through NABL-accredited partner laboratories, backed by batch copper, LA, and strip test reports."],
]

const glossary = [
  ["Earth electrode", "The conductor buried in the ground that makes the electrical connection to earth: pipe, rod, plate or chemical earthing electrode."],
  ["Earth resistance", "Resistance in ohms (Ω) between the electrode and true earth. Lower values dissipate fault current more safely."],
  ["Soil resistivity", "Resistance of the soil itself, in ohm-metres (Ω·m). It varies with moisture, temperature and salt content, and drives electrode design."],
  ["Backfill compound", "Conductive material packed around an electrode to lower contact resistance and retain moisture. Ash compound is mineral-based and non-soluble."],
  ["Test link", "A removable link at the pit that isolates the electrode for testing without dismantling the installation."],
  ["ESE air terminal", "Early Streamer Emission lightning terminal. It launches an upward leader earlier than a plain rod, giving a larger protection radius."],
  ["Protection level (I–IV)", "Lightning protection class selected by risk assessment. Level I is the most stringent and gives the smallest radius per terminal."],
  ["Exothermic welding", "A molecular bond between conductors made with a powder charge in a graphite mould. It does not loosen or corrode like a bolted joint."],
]

export default function TechnicalGuidePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Technical Guide" }]}
        eyebrow="Engineering reference · IS 3043 · NF C 17-102 · IEC 62305"
        title="Earthing and lightning protection specification manual."
        intro="Resistance benchmarks, Indian soil resistivity ranges, and field-testing procedures for preliminary planning. Final system design must follow an on-site soil resistivity survey and the project specification."
      >
        <nav aria-label="On this page" className="mt-8 lg:hidden">
          <ol className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {jump.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex gap-2 text-ink-muted underline decoration-black/15 underline-offset-[6px] transition-colors hover:text-ink hover:decoration-ash-orange">
                  <span className="font-mono text-[11px] tabular-nums text-black/40">{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHeader>

      <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Table of contents" className="sticky top-28">
            <Label>Contents</Label>
            <SectionNav sections={jump.map(([id, label]) => ({ id, label }))} />
          </nav>
        </aside>

        <div className="min-w-0 divide-y divide-black/10 lg:col-span-9 [&>section]:scroll-mt-28 [&>section]:py-16 [&>section:first-child]:pt-0 [&>section:last-child]:pb-0">
          <section id="resistance" aria-labelledby="resistance-h">
            <Reveal className="max-w-3xl">
              <Label>01 // Target resistance</Label>
              <h2 id="resistance-h" className={h2}>Commonly specified earth resistance.</h2>
              <p className={lead}>
                Typical maximum values in Indian practice. The consultant&rsquo;s specification, the equipment
                manufacturer&rsquo;s requirement, or the applicable utility standard always takes precedence.
              </p>
              <RefTable head={["Installation", "Max. resistance"]} rows={targets} />
            </Reveal>
          </section>

          <section id="soil" aria-labelledby="soil-h">
            <Reveal className="max-w-3xl">
              <Label>02 // Soil resistivity</Label>
              <h2 id="soil-h" className={h2}>Typical soil resistivity across India.</h2>
              <p className={lead}>
                Order-of-magnitude values. A single site can vary ten-fold between monsoon and peak summer, which is
                why every Ash® design begins with a measured reading.
              </p>
              <RefTable head={["Soil type", "Resistivity (Ω·m)"]} rows={soils} />
              <Link href="/contact?service=soil-testing" className="link-arrow mt-8">
                Schedule a Wenner four-pin soil survey <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </section>

          <section id="testing" aria-labelledby="testing-h">
            <Reveal>
              <Label>03 // Pit testing</Label>
              <h2 id="testing-h" className={h2}>Fall-of-potential test procedure.</h2>
            </Reveal>
            <div className="mt-10 grid gap-10 xl:grid-cols-2 xl:gap-12">
              <Reveal>
                <ol className="divide-y divide-black/10 border-y border-black/10">
                  {steps.map((s, i) => (
                    <li key={i} className="grid grid-cols-[2.75rem_1fr] py-5 text-[15px] leading-relaxed text-ink">
                      <span className="pt-0.5 font-mono text-[11px] tabular-nums tracking-[0.14em] text-black/45">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={0.08} className="bg-[#F6F5F2] p-6 lg:p-8">
                <PitDiagram />
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">
                  Fig. 01 — Ash® chemical earthing pit in section. Not to scale
                </p>
              </Reveal>
            </div>
          </section>

          <section id="standards" aria-labelledby="standards-h">
            <Reveal className="max-w-3xl">
              <Label>04 // Governing standards</Label>
              <h2 id="standards-h" className={h2}>Codes and compliance matrix.</h2>
              <p className={lead}>
                All Ash® earthing electrodes and Ash® Stormflash ESE systems are manufactured under ISO 9001:2015 quality
                controls and verified through NABL-accredited partner laboratories.
              </p>
            </Reveal>
            <Reveal>
              <dl className="mt-10 divide-y divide-black/10 border-y border-black/10">
                {standards.map(([t, d]) => (
                  <div key={t} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
                    <dt className="font-mono text-[13px] font-medium tabular-nums text-ink">{t}</dt>
                    <dd className="text-[15px] leading-relaxed text-ink-muted">{d}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/contact?inquiry=datasheets" className="link-arrow mt-8">
                Request test reports or datasheets for a tender <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </section>

          <section id="glossary" aria-labelledby="glossary-h">
            <Reveal>
              <Label>05 // Glossary</Label>
              <h2 id="glossary-h" className={h2}>Key terms.</h2>
            </Reveal>
            <dl className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {glossary.map(([t, d]) => (
                <div key={t} className="border-t border-black/10 py-5">
                  <dt className="text-[17px] font-medium text-ink">{t}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="faq" aria-labelledby="faq-h">
            <Reveal>
              <Label>06 // FAQ</Label>
              <h2 id="faq-h" className={h2}>Technical &amp; procurement FAQs.</h2>
            </Reveal>
            <Reveal delay={0.08} className="mt-10">
              <FaqList />
            </Reveal>
          </section>
        </div>
      </div>

      <CtaBand />
    </>
  )
}

const h2 = "mt-5 text-[28px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[36px]"
const lead = "mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-muted"

function RefTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="mt-8 w-full text-left text-[15px]">
      <thead>
        <tr className="border-b border-black/20">
          {head.map((h, i) => (
            <th key={h} scope="col" className={`pb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-black/45 ${i > 0 ? "pl-4 text-right" : "pr-4"}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b]) => (
          <tr key={a} className="border-b border-black/10">
            <th scope="row" className="py-3.5 pr-4 font-medium text-ink">{a}</th>
            <td className="whitespace-nowrap py-3.5 pl-4 text-right font-mono text-[14px] tabular-nums text-ink">
              <Value v={b} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Splits the comparison sign off the figure so it can be dimmed. The Google latin subset lacks ≤ ≥ ≈, so those fall through to the next monospace in --font-mono (SF Mono / Menlo / Consolas). */
function Value({ v }: { v: string }) {
  const m = /^([≤≥≈])\s*(.*)$/.exec(v)
  if (!m) return v
  return (
    <>
      <span className="mr-1.5 text-ink-faint">{m[1]}</span>
      {m[2]}
    </>
  )
}
