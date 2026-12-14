import Link from "next/link"
import SectionHeading from "@/components/shared/section-heading"
import PitDiagram from "@/components/shared/pit-diagram"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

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

export default function HowItWorks() {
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
