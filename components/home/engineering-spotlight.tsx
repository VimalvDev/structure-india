import Link from "next/link"
import Comparison from "@/components/home/comparison"
import PitDiagram from "@/components/shared/pit-diagram"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

export default function EngineeringSpotlight() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="container-site">
        <Reveal className="max-w-4xl">
          <Label>How it works</Label>
          <h2 className="mt-5 text-[32px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[52px]">
            The electrode never touches the soil,{" "}
            <span className="text-ink-quiet">so there is nothing to corrode and nothing to top up.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <PitDiagram />
            <p className="mt-3 text-[13px] text-ink-faint">Ash gel earthing pit in section. Not to scale</p>
            <Link href="/products/gel-earthing-electrode" className="link-arrow mt-8">
              Gel electrode specifications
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
