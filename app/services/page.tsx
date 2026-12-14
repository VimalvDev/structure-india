import Link from "next/link"
import type { Metadata } from "next"
import { Check } from "lucide-react"
import { services } from "@/lib/data/services"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import { Label } from "@/components/shared/earth-mark"
import RevealImage from "@/components/motion/reveal-image"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Services — Soil Testing, Earthing Design, Installation & AMC",
  description:
    "Soil resistivity testing, earthing system design to IS 3043, supply and installation, lightning protection, testing, commissioning and annual maintenance contracts across India.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="We design it, install it and test it, then come back to test it again"
        intro="Material-only supply suits contractors with their own crews. For everyone else, we run the job from the first soil reading to the handover report, with the same team throughout."
        aside={
          <ol className="rounded-2xl border border-line bg-surface p-2">
            {services.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex items-center gap-4 rounded-lg px-4 py-3 text-[15px] text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
                >
                  <span className="font-mono text-[13px] tabular-nums text-ink-faint">{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        }
      />

      <div className="container-site py-20 lg:py-28">
        <ol>
          {services.map((s, i) => (
            <Reveal
              as="li"
              key={s.id}
              id={s.id}
              className="grid scroll-mt-28 gap-8 border-t border-line-strong py-14 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-8"
            >
              <span className="font-mono text-sm tabular-nums text-ink-faint lg:col-span-1">{i + 1}</span>
              <div className="lg:col-span-6">
                <h2 className="text-[28px] leading-tight text-ink sm:text-[32px]">{s.title}</h2>
                <p className="mt-4 text-[17px] leading-[1.7] text-ink-muted">{s.detail}</p>
              </div>
              <div className="rounded-xl bg-surface-alt p-6 lg:col-span-4 lg:col-start-9">
                <p className="text-sm font-medium text-ink-muted">You receive</p>
                <ul className="mt-4 space-y-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-[15px] text-ink">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-si-green" strokeWidth={1.5} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <section className="bg-night py-20 text-dim lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-6">
            <RevealImage
              src="/img/hero-image.png"
              alt="Ash gel earthing electrodes ready for dispatch"
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <Label dark>Supply only</Label>
            <h2 className="mt-4 text-[32px] leading-[1.1] sm:text-[40px]">Buying material for your own crew</h2>
            <p className="mt-5 text-[17px] leading-[1.65] text-dim-2">
              We dispatch electrodes, backfill compound, chamber covers, conductors and lightning protection hardware
              to contractors and EPC companies across India, with installation instructions and test reports for your
              file.
            </p>
            <Stagger className="mt-8 flex flex-col gap-3 sm:flex-row">
              <StaggerItem>
                <Link href="/products" className="btn btn-light w-full">Browse products</Link>
              </StaggerItem>
              <StaggerItem>
                <Link href="/contact?type=quote" className="btn btn-ghost-light w-full">Ask for a material quote</Link>
              </StaggerItem>
            </Stagger>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
