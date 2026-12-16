import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { services } from "@/lib/data/services"
import { media, type Media } from "@/lib/data/media"
import { productGroups, getGroupProducts } from "@/lib/data/product-groups"
import CtaBand from "@/components/shared/cta-band"
import PageHeader from "@/components/shared/page-header"
import SectionNav from "@/components/products/section-nav"
import MediaSlot from "@/components/shared/media-slot"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

const idx = (i: number) => String(i + 1).padStart(2, "0")

export const metadata: Metadata = {
  title: "Services — Soil Testing, Earthing Design, Installation, Lightning Protection & AMC",
  description:
    "Soil resistivity testing, earthing system design to IS 3043, supply and installation, Ash® Stormflash ESE and conventional (CLP / Faraday mesh) lightning protection, testing, commissioning and AMC across India.",
}

/** Photos shown beside a service's deliverables. Services without one give the deliverables the full width. */
const servicePhotos: Record<string, Media> = {
  "soil-testing": media.soilTesting,
  installation: media.installation,
  lightning: media.lightning,
}

const steps = [
  {
    t: "Precision Boring",
    d: "6–8″ boreholes drilled to 2 m or 3 m depth, scaled into interconnected multi-pit grids for high-resistivity sites.",
  },
  {
    t: "Electrode & BFC Slurry",
    d: "Vertical electrode alignment encased in a dense, homogeneous Ash backfill compound slurry with zero air voids.",
  },
  {
    t: "Bonding & Inspection Chamber",
    d: "Permanent exothermic or bolted strip termination paired with an accessible G.I. test link and heavy-duty pit cover.",
  },
  {
    t: "Commissioned Verification",
    d: "Calibrated fall-of-potential resistance testing at handover, delivered with signed site logs for audit records.",
  },
]

const soils = [
  ["Normal / Loam Soil", "Standard 2–3 m chemical earthing electrode pit"],
  ["Dry Sandy / High Resistivity", "Deep-bore installation + parallel pit grid"],
  ["Rocky / Hilly Terrain", "Radial trenching & interconnected grid architecture"],
]

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Services" }]}
        eyebrow="Turnkey EPC · IS 3043 · IEC 62305 · NF C 17-102"
        title="Earthing and lightning protection services, from survey to commissioning."
        intro="Soil resistivity surveys, IS 3043 system design, turnkey installation, lightning protection, and lifecycle AMC—executed by in-house teams with zero subcontracting and single-point accountability for industrial, commercial, and PSU sites across India."
      />

      {/* ── Core services: sticky index left, hairline modules right ── */}
      <section className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-8 lg:py-28" aria-label="Services">
        <aside className="lg:col-span-4">
          <nav aria-label="Services on this page" className="lg:sticky lg:top-28">
            <Label>Service index</Label>
            <SectionNav sections={services.map((s) => ({ id: s.id, label: s.title }))} />
            <p className="mt-10 hidden max-w-xs border-t border-black/10 pt-6 text-sm leading-relaxed text-ink-muted lg:block">
              Each stage can be procured individually or as a single turnkey EPC package. Submit site parameters for a
              formal technical proposal.
            </p>
            <Link href="/contact?type=quote" className="link-arrow mt-4 hidden text-sm lg:inline-flex">
              Request a proposal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </aside>

        <ol className="border-b border-black/10 lg:col-span-8">
          {services.map((s, i) => {
            const photo = servicePhotos[s.id]
            return (
              <Reveal as="li" key={s.id} id={s.id} className="scroll-mt-28 border-t border-black/10 py-12 lg:py-16">
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="tabular-nums text-ink">{idx(i)} / {idx(services.length - 1)}</span>
                  <span className="text-black/45">{s.standard}</span>
                </div>
                <h2 className="mt-6 text-[28px] font-medium leading-[1.05] tracking-[-0.035em] text-ink lg:text-[40px]">{s.title}</h2>
                <div className={`mt-8 grid gap-10 ${photo ? "md:grid-cols-2" : ""}`}>
                  <div>
                    <p className="max-w-xl text-[16px] leading-[1.7] text-ink-muted">{s.detail}</p>
                    <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">Deliverables</p>
                    <ul className="mt-3 divide-y divide-black/10 border-y border-black/10">
                      {s.deliverables.map((d, di) => (
                        <li key={d} className="grid grid-cols-[2.25rem_1fr] py-3 text-[15px] leading-snug text-ink">
                          <span className="pt-0.5 font-mono text-[11px] tabular-nums text-black/40">{idx(di)}</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/contact?service=${s.id}`} className="link-arrow mt-8">
                      {s.cta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  {photo && (
                    <div className="group relative aspect-[4/3] self-start overflow-hidden bg-night md:aspect-[4/5]">
                      <MediaSlot
                        media={photo}
                        sizes="(min-width:1024px) 28vw, (min-width:768px) 45vw, 100vw"
                        className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </ol>
      </section>

      {/* ── Field execution: matte band, continuous hairline grid ── */}
      <section className="bg-night py-20 text-white lg:py-28">
        <div className="container-site">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Label dark>Field execution standard · IS 3043</Label>
              <h2 className="mt-5 text-[34px] leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[56px]">
                Installation discipline that holds commissioning values.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/65 lg:col-span-5">
              Long-term earthing performance depends as much on installation discipline as on electrode metallurgy.
              Controlled boring depth, void-free backfill, and verified termination keep commissioning values stable
              through the asset lifecycle.
            </p>
          </Reveal>

          <Stagger as="ol" className="mt-14 grid divide-y divide-white/12 border-y border-white/12 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {steps.map((st, i) => (
              <StaggerItem as="li" key={st.t} className="flex flex-col py-8 lg:px-6 lg:py-10 lg:first:pl-0 lg:last:pr-0">
                <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-white/45">{idx(i)}</span>
                <h3 className="mt-10 text-lg font-medium text-white">{st.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{st.d}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-14">
            <Label dark>Soil-condition adaptation</Label>
            <dl className="mt-4 grid divide-y divide-white/12 border-t border-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
              {soils.map(([soil, approach]) => (
                <div key={soil} className="py-5 md:px-6 md:first:pl-0">
                  <dt className="text-[15px] font-medium text-white">{soil}</dt>
                  <dd className="mt-1 text-sm text-white/60">{approach}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── Engagement models: two-column hairline comparison ── */}
      <section className="container-site py-20 lg:py-28" aria-labelledby="models-h">
        <Reveal>
          <Label>Engagement models</Label>
          <h2 id="models-h" className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
            Two procurement routes.
          </h2>
        </Reveal>
        <div className="mt-12 grid divide-y divide-black/10 border-y border-black/10 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <Reveal className="flex flex-col py-10 lg:pr-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">A / Turnkey EPC</p>
            <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-ink lg:text-3xl">Supply, installation &amp; commissioning</h3>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink-muted">
              For factories, substations, data centres, commercial towers, and PSUs requiring single-vendor
              accountability—from soil resistivity survey to commissioning verification.
            </p>
            <Ledger
              rows={[
                ["Survey", "On-site Wenner four-pin soil resistivity survey"],
                ["Design", "IS 3043 & IEC 62305 system design"],
                ["Execution", "In-house teams · zero subcontracting"],
                ["Handover", "Calibrated test certificate per pit"],
              ]}
            />
            <div className="mt-auto pt-10">
              <Link href="/contact?type=quote" className="btn btn-dark">
                Request turnkey proposal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col py-10 lg:pl-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">B / Direct material supply</p>
            <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-ink lg:text-3xl">Material-only supply</h3>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink-muted">
              For EPC contractors and electrical integrators executing with their own site crews. Electrodes, BFC bags,
              pit chambers, busbars, and Ash® Stormflash ESE systems, dispatched with material test certificates and technical manuals.
            </p>
            <Ledger
              rows={[
                ["Dispatch", "Pan-India logistics"],
                ["Compliance", "ISO 9001 · CE · RoHS · IS 3043"],
                ["Catalogue", `${productGroups.flatMap(getGroupProducts).length} products · ${productGroups.length} categories`],
                ["Documentation", "NABL-accredited lab & calibration reports · material test certificates"],
              ]}
            />
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <Link href="/products" className="btn btn-dark">
                Explore catalogue <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact?type=quote" className="btn btn-outline">
                Request commercial quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

function Ledger({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-8 divide-y divide-black/10 border-y border-black/10">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-3 text-[15px]">
          <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">{k}</dt>
          <dd className="text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
