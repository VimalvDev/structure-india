import Link from "next/link"
import Comparison from "@/components/home/comparison"
import PitDiagram from "@/components/shared/pit-diagram"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

export default function EngineeringSpotlight() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="container-site">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-6">
            <Label>04 // Chemical Earthing</Label>
            <h2 className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px] lg:text-[52px]">
              Zero-maintenance chemical earthing architecture.
            </h2>
          </div>
          <p className="max-w-xl text-[17px] leading-[1.65] text-ink-muted lg:col-span-5 lg:col-start-8">
            Unlike conventional salt-and-charcoal pits that corrode and drift seasonally, Ash® electrodes remain isolated
            inside a non-soluble conductive mineral backfill—preserving stable commissioning resistance across dry and
            monsoon cycles.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <PitDiagram />
            <p className="mt-3 text-[13px] text-ink-faint">Ash® chemical earthing pit in section. Not to scale</p>
            <Link href="/products/chemical-earthing-electrode" className="link-arrow mt-8">
              Chemical earthing electrode specifications
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <Comparison />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
