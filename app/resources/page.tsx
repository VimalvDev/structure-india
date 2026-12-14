import Link from "next/link"
import type { Metadata } from "next"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import FaqList from "@/components/shared/faq-list"
import PitDiagram from "@/components/shared/pit-diagram"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Technical Resources — Earthing & Lightning Protection Guide",
  description:
    "Practical reference for earthing design: commonly specified earth resistance values, typical soil resistivity, how to test an earth pit, and a glossary of earthing and lightning protection terms.",
}

const targets = [
  ["Generating stations", "≤ 0.5 Ω"],
  ["EHV / large substations", "≤ 1 Ω"],
  ["33 kV & 11 kV substations", "≤ 2 Ω"],
  ["Data centres, telecom & sensitive electronics", "≤ 1 Ω"],
  ["Distribution transformer neutral", "≤ 5 Ω"],
  ["Lightning protection earth termination", "≤ 10 Ω"],
]

const soils = [
  ["Wet organic soil, marshy ground", "≈ 10"],
  ["Moist clay or loam", "≈ 100"],
  ["Dry sandy or gravelly soil", "≈ 1,000"],
  ["Rock / bedrock", "≈ 10,000 and above"],
]

const glossary = [
  ["Earth electrode", "The conductor buried in the ground that makes the electrical connection to earth — pipe, rod, plate or gel electrode."],
  ["Earth resistance", "Resistance in ohms (Ω) between the electrode and true earth. Lower is better; it decides how much fault current flows safely away."],
  ["Soil resistivity", "Resistance of the soil itself, in ohm-metres (Ω·m). It changes with moisture, temperature and salt content, and drives electrode design."],
  ["Backfill compound", "Conductive material packed around an electrode to lower contact resistance and hold moisture. Ash compound is mineral-based and not water-soluble."],
  ["Test link", "A removable link at the pit that lets the electrode be disconnected and tested without dismantling the installation."],
  ["ESE air terminal", "Early Streamer Emission lightning terminal. It launches an upward leader before a plain rod would, giving a larger protection radius."],
  ["Protection level (I–IV)", "Lightning protection class chosen from a risk assessment. Level I is the most stringent and gives the smallest protection radius per terminal."],
  ["Exothermic welding", "A molecular joint between conductors made with a powder charge in a graphite mould. It does not loosen or corrode like a bolted joint."],
]

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Resources" }]}
        eyebrow="Technical resources"
        title="A working reference for earthing and lightning protection"
        intro="The figures our engineers reach for on site. Use them for early planning — your final design should always be based on a measured soil reading and the specification for your installation."
      >
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
          {[
            ["#resistance", "Target resistance"],
            ["#soil", "Soil resistivity"],
            ["#testing", "Testing a pit"],
            ["#glossary", "Glossary"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-sm text-ink transition-colors hover:bg-surface-alt">
              {label}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container-site space-y-24 py-20 lg:space-y-32 lg:py-28">
        <Reveal as="section" id="resistance" className="grid scroll-mt-28 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="text-[32px] leading-[1.1] text-ink sm:text-[40px]">Commonly specified earth resistance</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
              Typical maximum values used in Indian practice. Your consultant’s specification, the equipment
              manufacturer’s requirement or the applicable utility standard always takes precedence.
            </p>
          </div>
          <RefTable head={["Installation", "Max. resistance"]} rows={targets} />
        </Reveal>

        <Reveal as="section" id="soil" className="grid scroll-mt-28 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="text-[32px] leading-[1.1] text-ink sm:text-[40px]">Typical soil resistivity</h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-muted">
              Order-of-magnitude values. The same site can vary ten-fold between the monsoon and May, which is
              exactly why conventional salt pits drift — and why we measure before we design.
            </p>
            <Link href="/services#soil-testing" className="link-arrow mt-6">Book a soil resistivity test →</Link>
          </div>
          <RefTable head={["Soil type", "Resistivity (Ω·m)"]} rows={soils} />
        </Reveal>

        <Reveal as="section" id="testing" className="grid scroll-mt-28 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="text-[32px] leading-[1.1] text-ink sm:text-[40px]">How an earth pit is tested</h2>
            <ol className="mt-6 border-t border-line">
              {[
                "Open the chamber cover and disconnect the test link so the electrode is isolated from the installation.",
                "Drive the current and potential spikes in a straight line from the pit — typically at about 100% and 62% of the test distance.",
                "Take the reading on a calibrated earth tester (fall-of-potential method). Move the potential spike either side to confirm a stable value.",
                "Reconnect the test link, apply petroleum jelly to the terminal and record the reading with the date and weather.",
              ].map((s, i) => (
                <li key={i} className="grid grid-cols-[40px_1fr] border-b border-line py-4 text-[15px] leading-relaxed text-ink">
                  <span className="font-mono text-sm tabular-nums text-ink-faint">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4 sm:p-8">
            <PitDiagram className="h-auto w-full" />
          </div>
        </Reveal>

        <Reveal as="section" id="glossary" className="scroll-mt-28">
          <h2 className="text-[32px] leading-[1.1] text-ink sm:text-[40px]">Glossary</h2>
          <dl className="mt-10 grid gap-x-12 border-t border-line md:grid-cols-2">
            {glossary.map(([t, d]) => (
              <div key={t} className="border-b border-line py-5">
                <dt className="text-[17px] font-medium text-ink">{t}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{d}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal as="section" id="faq" className="grid scroll-mt-28 gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Label>FAQ</Label>
            <h2 className="text-[32px] leading-[1.1] text-ink sm:text-[40px]">Frequently asked questions</h2>
          </div>
          <FaqList />
        </Reveal>
      </div>

      <CtaBand />
    </>
  )
}

function RefTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="w-full text-left text-[15px]">
        <thead>
          <tr className="border-b border-line bg-surface-alt">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`px-5 py-3 text-[13px] font-medium text-ink-muted ${i > 0 ? "text-right" : ""}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-line first:border-0">
              <th scope="row" className="px-5 py-3.5 font-medium text-ink">{a}</th>
              <td className="px-5 py-3.5 text-right font-mono text-sm tabular-nums text-ink">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
