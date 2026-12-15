import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/site"
import { media } from "@/lib/data/media"
import CtaBand from "@/components/shared/cta-band"
import PageHeader from "@/components/shared/page-header"
import { Label } from "@/components/shared/earth-mark"
import RevealImage from "@/components/motion/reveal-image"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Structure India manufactures Ash maintenance-free earthing and lightning protection systems in Ghaziabad. ISO 9001:2015 certified, MSME and NSIC registered, supplying across India since 2005.",
}

const facts = [
  [String(site.founded), "Year established"],
  ["Ghaziabad, UP", "Corporate & manufacturing base"],
  ["Ash®", "Registered product trademark"],
  ["ISO 9001:2015", "Certified quality system"],
]

const principles = [
  {
    t: "Measure Before Designing",
    d: "Every turnkey installation starts with on-site soil resistivity measurements. Electrode specification, depth, and pit count are engineered from field data—not generic assumptions.",
  },
  {
    t: "Independently Type-Tested",
    d: "Electrodes are manufactured to IS 3043 and independently tested at CPRI and RDSO. Stormflash ESE lightning terminals are certified to NF C 17-102 (2011).",
  },
  {
    t: "In-House Execution",
    d: "Turnkey supply-and-install projects are executed by our own trained field teams with zero subcontracting—maintaining direct accountability from design to commissioning.",
  },
  {
    t: "Lifecycle Accountability",
    d: "Commissioning resistance values are logged per pit at handover, backed by scheduled pre- and post-monsoon AMC testing to verify long-term compliance.",
  },
]

const registrations = [
  ["ISO 9001:2015", "Quality management system", "Certified"],
  ["IS 3043", "Code of practice for earthing", "Compliant"],
  ["NF C 17-102 (2011)", "ESE lightning protection", "Certified"],
  ["CPRI", "70 kA (8/20 µs) impulse test", "Type-tested"],
  ["RDSO", "Railway evaluation", "Tested"],
  ["MSME / Udyam", "Enterprise registration", "Registered"],
  ["NSIC", "Government purchase registration", "Registered"],
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "About" }]}
        eyebrow={`Structure India · Est. ${site.founded} · Ghaziabad`}
        title="Two decades engineering earthing and lightning protection."
        intro="Founded in Ghaziabad in 2005, Structure India manufactures the Ash® range of maintenance-free earthing systems and Stormflash® ESE lightning protection—delivering compliant hardware and turnkey execution for critical infrastructure across India."
      >
        <dl className="mt-10 grid grid-cols-2 border-t border-black/10 lg:grid-cols-4">
          {facts.map(([k, v], i) => (
            <div
              key={v}
              // Hairline before every column except the first in each row (2 per row on mobile, 4 on desktop)
              className={`flex flex-col border-black/10 pt-6 ${i % 2 ? "border-l pl-4 sm:pl-6" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i < 2 ? "pb-6 lg:pb-0" : ""}`}
            >
              {/* dt first for valid <dl> grouping; `order` puts the figure on top */}
              <dt className="order-2 mt-1 font-mono text-[11px] uppercase leading-snug tracking-[0.1em] text-black/45">{v}</dt>
              <dd className="order-1 text-xl font-semibold tabular-nums tracking-tight text-ink sm:text-2xl">{k}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* ── Origin & capability: asymmetric narrative + hardware frame ── */}
      <section className="container-site py-20 lg:py-28" aria-labelledby="origin-h">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <Label>01 // Origin &amp; capability</Label>
            <h2 id="origin-h" className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
              Engineered to resolve conventional earthing failure in Indian soil.
            </h2>
            <div className="prose-site mt-8">
              <p>
                Structure India was established in 2005 in Ghaziabad, NCR, to address a persistent failure point in
                electrical infrastructure: conventional salt-and-charcoal earth pits that passed commissioning checks
                but degraded rapidly across dry summers and heavy monsoons.
              </p>
              <p>
                We engineered Ash®, our registered line of maintenance-free gel earthing electrodes and non-soluble
                mineral backfill compound. By isolating the electrode from direct soil corrosion and maintaining steady
                moisture retention, Ash systems hold stable earth resistance over long service lifecycles.
              </p>
              <p>
                The portfolio now spans complete grounding and roof-protection systems—copper-bonded rods and plates,
                inspection chambers, test links, busbars, exothermic welding kits, and Stormflash® ESE air
                terminals—supplied directly to EPC contractors or delivered turnkey by our in-house engineering teams.
              </p>
            </div>
          </Reveal>
          {/* Interim photo; a Ghaziabad facility shot is requested in IMAGES_NEEDED.md */}
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <div className="group relative aspect-[4/5] overflow-hidden bg-night">
              <RevealImage
                src={media.electrodes.src}
                alt={media.electrodes.alt}
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">Fig. 01 — Ash® gel earthing electrodes</p>
          </Reveal>
        </div>
      </section>

      {/* ── Operating principles: 2×2 hairline grid on a soft tonal surface ── */}
      <section className="bg-[#F6F5F2] py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <Label>02 // Operating principles</Label>
            <h2 className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
              Documented engineering discipline.
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink-muted">
              From raw material verification to post-handover testing, manufacturing and site execution follow the same
              documented controls on every project.
            </p>
          </Reveal>
          <ol className="grid border-y border-black/10 sm:grid-cols-2 lg:col-span-8">
            {principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.t}
                delay={i * 0.04}
                // Inner cross-dividers only: right edge on the left column, top edge on the second row
                className={`flex flex-col border-black/10 py-10 sm:px-8 ${i % 2 ? "sm:pr-0" : "sm:border-r sm:pl-0"} ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""}`}
              >
                <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-black/45">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-xl font-medium tracking-[-0.02em] text-ink">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Corporate identity & registration ledger ── */}
      <section className="container-site py-20 lg:py-28" aria-labelledby="identity-h">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <Label>03 // Corporate identity</Label>
            <h2 id="identity-h" className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
              One manufacturer, two registered brands.
            </h2>
            <dl className="mt-10 divide-y divide-black/10 border-y border-black/10">
              <div className="py-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">Legal entity</dt>
                <dd className="mt-2 text-lg font-medium text-ink">Structure India</dd>
                <dd className="mt-1 text-[15px] leading-relaxed text-ink-muted">
                  The registered manufacturing entity on our ISO 9001:2015 certificate, MSME (Udyam) and NSIC
                  registrations, GST documentation, and institutional tender submissions.
                </dd>
              </div>
              <div className="py-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">Registered trademarks</dt>
                <dd className="mt-2 text-lg font-medium text-ink">Ash® &amp; Stormflash®</dd>
                <dd className="mt-1 text-[15px] leading-relaxed text-ink-muted">
                  Ash® covers earthing electrodes, backfill compounds, and grounding accessories; Stormflash® covers ESE
                  lightning protection. Every branded component is manufactured and quality-checked by Structure India.
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/certifications" className="link-arrow">
                View certifications <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/clients" className="link-arrow">
                Client portfolio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <table className="w-full text-left">
              <caption className="pb-4 text-left font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">
                Registration ledger
              </caption>
              <tbody className="border-y border-black/10">
                {registrations.map(([code, scope, status]) => (
                  <tr key={code} className="border-t border-black/10 first:border-t-0">
                    <th scope="row" className="py-4 pr-4 font-mono text-[13px] font-medium tabular-nums text-ink">{code}</th>
                    <td className="py-4 pr-4 text-[15px] text-ink-muted">{scope}</td>
                    <td className="py-4 text-right font-mono text-[11px] uppercase tracking-[0.1em] text-si-green">{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[13px] text-ink-faint">
              Corporate office: {site.address.lines.join(", ")}
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
