import { industries } from "@/lib/data/services"
import SectionHeading from "@/components/shared/section-heading"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

export default function Industries() {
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
