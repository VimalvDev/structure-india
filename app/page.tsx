import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check, Minus } from "lucide-react"
import { ashProducts } from "@/lib/data/ash-products"
import { productGroups } from "@/lib/data/productGroups"
import { services, industries } from "@/lib/data/services"
import { credentials } from "@/lib/site"
import Hero from "@/components/home/hero"
import RadiusChart from "@/components/home/radius-chart"
import SectionHeading from "@/components/site/section-heading"
import ClientWall from "@/components/site/client-wall"
import CtaBand from "@/components/site/cta-band"
import FaqList from "@/components/site/faq-list"
import PitDiagram from "@/components/site/pit-diagram"
import { Label } from "@/components/site/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

const shortName = (n: string) => n.replace(/^Ash /, "").replace(/ — .*/, "")

export default function Home() {
  return (
    <>
      <Hero />
      <CredentialStrip />
      <ProductRange />
      <HowItWorks />
      <Comparison />
      <Stormflash />
      <Services />
      <Clients />
      <Industries />
      <Faq />
      <CtaBand />
    </>
  )
}

/* ── Credentials ────────────────────────────────────────────────────── */

function CredentialStrip() {
  return (
    <section className="border-b border-line bg-surface" aria-label="Certifications and test reports">
      <div className="container-site flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm text-ink-faint">Certified and independently tested</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {credentials.map((c) => (
            <li key={c.code} className="flex items-center gap-2 text-[15px] font-medium text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-si-green" aria-hidden="true" />
              {c.code}
            </li>
          ))}
        </ul>
        <Link href="/certifications" className="link-arrow shrink-0 text-sm">
          View certificates
        </Link>
      </div>
    </section>
  )
}

/* ── Product range ──────────────────────────────────────────────────── */

function ProductRange() {
  const [lead, ...rest] = productGroups
  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          align="split"
          eyebrow="Product range"
          title="Everything in a working earth pit, and on the roof above it"
          intro="Fourteen products in four groups, from the electrode in the ground to the air terminal on the roof. Each has a full spec sheet."
          action={
            <Link href="/products" className="link-arrow">
              Browse the catalogue
            </Link>
          }
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* Lead group with photo */}
          <Reveal className="lg:col-span-7">
            <Link
              href={`/products#${lead.id}`}
              className="group relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-2xl bg-night p-6 text-dim sm:p-8"
            >
              <Image
                src="/img/hero-image.png"
                alt="Ash copper and G.I. gel earthing electrodes at an industrial site"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-[50%_35%] transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12110F] via-[#12110F]/60 to-transparent" aria-hidden="true" />
              <div className="relative">
                <p className="text-sm text-dim-2">{lead.slugs.length} products</p>
                <h3 className="mt-2 text-[32px] leading-tight">{lead.label}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-dim-2">{lead.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {lead.slugs.map((slug) => {
                    const p = ashProducts.find((x) => x.slug === slug)
                    return p ? (
                      <li key={slug} className="rounded-md border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[13px] text-dim">
                        {shortName(p.name)}
                      </li>
                    ) : null
                  })}
                </ul>
              </div>
            </Link>
          </Reveal>

          {/* Remaining groups */}
          <Stagger className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface lg:col-span-5">
            {rest.map((g) => (
              <StaggerItem key={g.id} className="p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl text-ink">{g.label}</h3>
                  <Link href={`/products#${g.id}`} className="shrink-0 text-sm text-ink-faint transition-colors hover:text-ink">
                    View group
                  </Link>
                </div>
                <ul className="mt-4 space-y-1">
                  {g.slugs.map((slug) => {
                    const p = ashProducts.find((x) => x.slug === slug)
                    if (!p) return null
                    return (
                      <li key={slug}>
                        <Link
                          href={`/products/${slug}`}
                          className="group -mx-2 flex items-center justify-between rounded-md px-2 py-2 text-[15px] text-ink-muted transition-colors duration-150 hover:bg-surface-alt hover:text-ink"
                        >
                          {shortName(p.name)}
                          <ArrowRight
                            className="h-4 w-4 -translate-x-1 text-ink-faint opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

/* ── How the gel electrode works ────────────────────────────────────── */

function HowItWorks() {
  const steps = [
    {
      t: "The electrode never touches the soil",
      d: "The pipe sits inside a bore of Ash backfill compound. Soil chemistry cannot reach it, so nothing corrodes the conductor.",
    },
    {
      t: "The compound holds its own moisture",
      d: "The mineral backfill absorbs up to 20 times its dry volume in water and does not dissolve, so it stays in place through the monsoon.",
    },
    {
      t: "Resistance stays where you measured it",
      d: "With no corrosion and steady moisture, the ohmic value at handover holds instead of creeping up every dry season.",
    },
  ]
  return (
    <section className="border-y border-line bg-surface py-24 lg:py-32">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="How it works"
            title="Why a gel electrode needs no looking after"
            intro="A conventional earth depends on salt and charcoal staying wet. Ours does not depend on anything that runs out."
          />
          <Stagger as="ol" className="mt-12 space-y-8">
            {steps.map((s, i) => (
              <StaggerItem as="li" key={s.t} className="grid grid-cols-[40px_1fr] gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong font-mono text-[13px] text-ink-muted">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg text-ink">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <Link href="/products/gel-earthing-electrode" className="link-arrow mt-12">
              Gel electrode specifications
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-2xl border border-line bg-paper p-4 sm:p-8">
            <PitDiagram />
          </div>
          <p className="mt-3 text-[13px] text-ink-faint">Ash gel earthing pit in section. Not to scale</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Comparison ─────────────────────────────────────────────────────── */

const comparisonRows = [
  ["Routine maintenance", "Regular watering, salt and charcoal recharged", "None beyond a yearly resistance check"],
  ["Electrode corrosion", "Salt in direct contact corrodes the pipe or plate", "Electrode is isolated from the soil by the compound"],
  ["Resistance over time", "Rises in dry months and as the electrode corrodes", "Stable, with little seasonal change"],
  ["Monsoon", "Salt leaches away with rainwater", "Compound does not dissolve and stays put"],
  ["Pit size", "Large excavation for plate and backfill", "6–8 inch bore to electrode depth"],
  ["Replacement", "Typically re-dug every 3–4 years", "Designed to be installed once"],
]

function Comparison() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading eyebrow="Conventional or Ash" title="What changes when you stop using salt and charcoal" />

        {/* Desktop table */}
        <Reveal className="mt-14 hidden overflow-hidden rounded-2xl border border-line md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[24%] bg-surface px-6 py-4 text-sm font-medium text-ink-faint">
                  <span className="sr-only">Aspect</span>
                </th>
                <th scope="col" className="w-[38%] bg-surface px-6 py-4 text-[15px] font-medium text-ink-muted">
                  Conventional pipe or plate earthing
                </th>
                <th scope="col" className="w-[38%] bg-night px-6 py-4 text-[15px] font-medium text-dim">
                  Ash gel earthing electrode
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map(([k, a, b]) => (
                <tr key={k} className="border-b border-line last:border-0">
                  <th scope="row" className="bg-surface px-6 py-4 align-top text-[15px] font-medium text-ink">{k}</th>
                  <td className="bg-surface px-6 py-4 align-top text-[15px] text-ink-muted">
                    <span className="flex gap-3">
                      <Minus className="mt-1 h-4 w-4 shrink-0 text-ash-red" strokeWidth={1.5} aria-hidden="true" />
                      {a}
                    </span>
                  </td>
                  <td className="bg-surface-alt px-6 py-4 align-top text-[15px] text-ink">
                    <span className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-si-green" strokeWidth={1.5} aria-hidden="true" />
                      {b}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile: one card per row instead of a sideways-scrolling table */}
        <Stagger as="ul" className="mt-10 space-y-3 md:hidden">
          {comparisonRows.map(([k, a, b]) => (
            <StaggerItem as="li" key={k} className="rounded-xl border border-line bg-surface p-5">
              <p className="text-[15px] font-medium text-ink">{k}</p>
              <p className="mt-3 flex gap-3 text-sm text-ink-muted">
                <Minus className="mt-0.5 h-4 w-4 shrink-0 text-ash-red" strokeWidth={1.5} aria-hidden="true" />
                <span><span className="sr-only">Conventional: </span>{a}</span>
              </p>
              <p className="mt-2 flex gap-3 text-sm text-ink">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-si-green" strokeWidth={1.5} aria-hidden="true" />
                <span><span className="sr-only">Ash: </span>{b}</span>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ── Stormflash ESE feature ─────────────────────────────────────────── */

function Stormflash() {
  const pick = (slug: string): [number, number][] => {
    const rows = ashProducts.find((p) => p.slug === slug)!.specTables[0].rows
    return rows
      .map((r) => [Number(r[0]), Number(r[4])] as [number, number])
      .filter(([h]) => h <= 20)
  }
  const sf60 = pick("stormflash-60-ese-air-terminal")
  const at5 = sf60.find(([h]) => h === 5)!

  return (
    <section className="bg-night py-24 text-dim lg:py-32">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <Label dark>Lightning protection</Label>
            <h2 className="mt-4 text-[32px] leading-[1.1] sm:text-[40px] lg:text-[48px]">
              One terminal covers a radius of more than 100 metres
            </h2>
            <p className="mt-5 text-[17px] leading-[1.65] text-dim-2">
              Stormflash early streamer emission terminals send up a leader before a plain rod would, so fewer
              terminals cover more roof. 304L stainless steel, no battery or power supply, certified to NF C 17-102
              (2011) and UNE 21186:2011.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="relative mt-10 aspect-[16/10] overflow-hidden rounded-xl">
            <Image
              src="/img/bg.png"
              alt="Stormflash ESE air terminal on a factory roof with copper down conductors"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <div className="rounded-2xl border border-white/[0.08] bg-night-2 p-5 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-sm text-dim-2">Protection radius by mast height</p>
              <p className="text-right">
                <span className="font-mono text-[32px] font-medium tabular-nums text-dim">{at5[1]} m</span>
                <span className="block text-[13px] text-dim-3">Stormflash 60 on a {at5[0]} m mast</span>
              </p>
            </div>
            <div className="mt-6">
              <RadiusChart
                highlight={{ h: at5[0], r: at5[1] }}
                series={[
                  { name: "Stormflash 15", points: pick("stormflash-15-ese-air-terminal") },
                  { name: "Stormflash 60", points: sf60, accent: true },
                ]}
              />
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/products/stormflash-60-ese-air-terminal" className="btn btn-light">
              Stormflash 60 specifications
            </Link>
            <Link href="/products/stormflash-15-ese-air-terminal" className="btn btn-ghost-light">
              Stormflash 15
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Services ───────────────────────────────────────────────────────── */

function Services() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          align="split"
          eyebrow="Services"
          title="From the soil test to the handover report"
          intro="Buy the material alone, or let our engineers run the job end to end. Either way, the design starts with a measurement."
          action={
            <Link href="/services" className="link-arrow">
              How we run a project
            </Link>
          }
        />

        <div className="relative mt-16">
        {/* the conductor line connecting the steps */}
        <span className="absolute left-4 top-4 hidden h-px w-[calc(100%-2rem)] bg-line-strong lg:block" aria-hidden="true" />
        <span className="absolute bottom-4 left-4 top-4 w-px bg-line-strong lg:hidden" aria-hidden="true" />
        <Stagger as="ol" className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          {services.map((s, i) => (
            <StaggerItem as="li" key={s.id} className="relative grid grid-cols-[32px_1fr] gap-4 lg:block">
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-paper font-mono text-[13px] text-ink">
                {i + 1}
              </span>
              <Link href={`/services#${s.id}`} className="group block lg:mt-6">
                <h3 className="text-lg leading-snug text-ink transition-colors group-hover:text-ash-orange-deep">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.summary}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </div>
    </section>
  )
}

/* ── Clients ────────────────────────────────────────────────────────── */

function Clients() {
  return (
    <section className="bg-night py-24 text-dim lg:py-32">
      <div className="container-site">
        <SectionHeading
          dark
          align="split"
          eyebrow="Clients"
          title="Specified on sites where an earth cannot fail"
          intro="Power utilities, PSUs, the armed forces, railways, banks and telecom operators have used Ash earthing and lightning protection."
          action={
            <Link
              href="/clients"
              className="inline-flex text-[15px] font-medium text-dim underline decoration-white/25 underline-offset-[6px] transition-colors hover:decoration-ash-orange"
            >
              All clients by sector
            </Link>
          }
        />
        <div className="mt-16">
          <ClientWall />
        </div>
      </div>
    </section>
  )
}

/* ── Industries ─────────────────────────────────────────────────────── */

function Industries() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading eyebrow="Where it is used" title="Industries we earth and protect" />
        <Stagger as="ul" className="mt-14 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <StaggerItem as="li" key={ind.name} className="border-t border-line-strong py-6">
              <h3 className="text-[17px] text-ink">{ind.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{ind.note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/* ── FAQ ────────────────────────────────────────────────────────────── */

function Faq() {
  return (
    <section className="border-t border-line bg-surface py-24 lg:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Questions" title="What people ask us on site" />
          <Reveal>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
              Standards, target resistance values and installation detail are in our{" "}
              <Link href="/resources" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ash-orange">
                technical resources
              </Link>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <FaqList />
        </Reveal>
      </div>
    </section>
  )
}
