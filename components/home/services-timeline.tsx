import Link from "next/link"
import { services } from "@/lib/data/services"
import SectionHeading from "@/components/shared/section-heading"
import DrawLine from "@/components/motion/draw-line"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

export default function ServicesTimeline() {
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
          {/* The conductor line connecting the steps draws itself in as the section arrives */}
          <DrawLine axis="x" className="absolute left-4 top-4 hidden h-px w-[calc(100%-2rem)] bg-line-strong lg:block" />
          <DrawLine axis="y" className="absolute bottom-4 left-4 top-4 w-px bg-line-strong lg:hidden" />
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
