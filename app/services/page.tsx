import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight, Check } from "lucide-react"
import { services } from "@/lib/data/services"
import { media, type Media } from "@/lib/data/media"
import { productGroups, getGroupProducts } from "@/lib/data/product-groups"
import CtaBand from "@/components/shared/cta-band"
import MediaSlot from "@/components/shared/media-slot"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Services — Soil Testing, Earthing Design, Installation, Lightning Protection & AMC",
  description:
    "Soil resistivity testing, earthing system design to IS 3043, supply and installation, Stormflash ESE and conventional (CLP / Faraday mesh) lightning protection, testing, commissioning and AMC across India.",
}

const pillars = ["In-house execution teams · Zero subcontracting", "Pan-India project delivery", "IS 3043 · IEC 62305 · NF C 17-102"]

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
  ["Normal / Loam Soil", "Standard 2–3 m gel electrode pit"],
  ["Dry Sandy / High Resistivity", "Deep-bore installation + parallel pit grid"],
  ["Rocky / Hilly Terrain", "Radial trenching & interconnected grid architecture"],
]

export default function ServicesPage() {
  return (
    <>
      {/* ── Compact dark hero, curved bottom only (header floats over it, see DARK_HERO_PATHS) ── */}
      <section aria-label="Introduction" className="pb-4 md:pb-5">
        <div className="overflow-hidden rounded-b-[28px] bg-night bg-[radial-gradient(55%_90%_at_85%_10%,rgba(234,108,28,0.14),transparent_70%)] text-white md:rounded-b-[44px]">
          <div className="container-hero pb-12 pt-28 md:pb-16 md:pt-36">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-white/50">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/75">Services</li>
              </ol>
            </nav>
            <div className="mt-8">
              <Label dark>Turnkey Engineering &amp; Field Services</Label>
            </div>
            <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[64px]">
              End-to-end earthing &amp; lightning protection,{" "}
              <span className="text-dim-3">engineered for long-term compliance.</span>
            </h1>

            <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-8">
              <p className="max-w-xl text-[17px] leading-relaxed text-white/70 lg:col-span-6">
                From initial soil resistivity surveys to turnkey installation, commissioning, and scheduled AMC
                audits—our in-house engineering teams deliver single-point accountability for industrial, commercial,
                and PSU sites across India.
              </p>
              <ul className="flex flex-col gap-3 text-[15px] text-white/85 lg:col-span-5 lg:col-start-8" aria-label="How we work">
                {pillars.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 bg-ash-orange" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Services on this page" className="-mx-5 mt-10 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
              <ol className="flex w-max gap-2">
                {services.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/15"
                    >
                      <span className="font-mono text-xs tabular-nums text-white/50">{String(i + 1).padStart(2, "0")}</span>
                      {s.short}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* ── The five services ── */}
      <section className="container-hero py-6 lg:py-10" aria-label="Services">
        <ol>
          {services.map((s, i) => {
            const photo = servicePhotos[s.id]
            return (
              <Reveal
                as="li"
                key={s.id}
                id={s.id}
                className="grid scroll-mt-24 items-start gap-8 border-t border-black/10 py-14 first:border-t-0 lg:grid-cols-12 lg:gap-10 lg:py-16"
              >
                <div className="flex items-center gap-4 lg:col-span-2 lg:flex-col lg:items-start">
                  <span className="text-4xl font-medium tabular-nums tracking-tight text-black/20 lg:text-5xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex rounded-full bg-[#F3F2EE] px-3 py-1 text-xs font-medium text-ink-muted">
                    {s.standard}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h2 className="text-2xl font-medium leading-tight tracking-[-0.02em] text-ink lg:text-3xl">{s.title}</h2>
                  <p className="mt-4 text-[16px] leading-[1.7] text-ink-muted">{s.detail}</p>
                  <Link href={`/contact?service=${s.id}`} className="link-arrow mt-6">
                    {s.cta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className={`grid gap-4 lg:col-span-6 ${photo ? "sm:grid-cols-2" : ""}`}>
                  <div className="rounded-2xl bg-surface p-6">
                    <p className="text-sm font-medium text-ink-muted">Key Deliverables</p>
                    <ul className="mt-4 space-y-3">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex gap-3 text-[15px] leading-snug text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-si-green" strokeWidth={2} aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {photo && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-night sm:aspect-auto sm:min-h-[220px]">
                      <MediaSlot media={photo} sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 100vw" />
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </ol>
      </section>

      {/* ── Field execution: full-bleed dark band ── */}
      <section className="bg-night py-20 text-white lg:py-24">
        <div className="container-hero">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Label dark>Field Execution Standard</Label>
              <h2 className="mt-5 text-[34px] leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[56px]">
                Engineered for stable earth resistance{" "}
                <span className="text-dim-3">across every Indian soil condition.</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/65 lg:col-span-5">
              Long-term earthing performance depends as much on disciplined installation as on electrode metallurgy.
              Controlled boring depth, air-pocket-free backfill compaction, and verified termination ensure commissioning
              values hold year after year.
            </p>
          </Reveal>

          <Stagger as="ol" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
            {steps.map((st, i) => (
              <StaggerItem as="li" key={st.t} className="flex flex-col rounded-2xl bg-[#141414] p-6">
                <span className="font-mono text-sm tabular-nums text-ash-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-lg font-medium text-white">{st.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{st.d}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/45">Adapting to Indian Soil Conditions</p>
            <dl className="mt-4 grid border-t border-white/10 md:grid-cols-3">
              {soils.map(([soil, approach]) => (
                <div key={soil} className="border-b border-white/10 py-5 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
                  <dt className="text-[15px] font-medium text-white">{soil}</dt>
                  <dd className="mt-1 flex gap-2 text-sm text-white/60">
                    <span aria-hidden="true">→</span>
                    {approach}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── Two buying paths ── */}
      <section className="container-hero grid grid-cols-1 gap-6 py-16 lg:grid-cols-2 lg:py-20" aria-label="How to buy">
        <Reveal className="flex flex-col rounded-2xl bg-surface p-8 lg:p-10">
          <Label>Turnkey EPC</Label>
          <h2 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-ink lg:text-3xl">Turnkey Supply &amp; Installation</h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink-muted">
            Built for factories, substations, data centres, commercial towers, and PSUs seeking single-vendor
            accountability—from initial soil survey to certified commissioning.
          </p>
          <ul className="mt-6 grid gap-2.5 text-[15px] text-ink sm:grid-cols-2">
            {[
              "On-site soil resistivity survey",
              "IS 3043 & IEC 62305 design",
              "In-house field teams (zero subcontracting)",
              "Certified test report per pit",
            ].map((x) => (
              <li key={x} className="flex gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-si-green" strokeWidth={2} aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <Link href="/contact?type=quote" className="btn btn-dark">
              Request turnkey proposal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col rounded-2xl bg-surface p-8 lg:p-10">
          <Label>Direct Supply</Label>
          <h2 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-ink lg:text-3xl">Material-Only Supply</h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink-muted">
            Tailored for EPC contractors and electrical integrators executing with their own site crews. Ready-to-dispatch
            electrodes, BFC bags, pit chambers, busbars, and Stormflash ESE systems—backed by test reports and technical
            manuals.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[15px]">
            {[
              ["Dispatch", "Pan-India logistics"],
              ["Compliance", "CPRI · RDSO · IS 3043"],
              ["Catalogue", `${productGroups.flatMap(getGroupProducts).length} products across ${productGroups.length} categories`],
              ["Documentation", "Test certificates & installation manual"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-ink-faint">{k}</dt>
                <dd className="mt-0.5 font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <Link href="/products" className="btn btn-dark">
              Explore catalogue <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact?type=quote" className="btn bg-white text-ink hover:bg-surface-alt">
              Request commercial quote
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  )
}
