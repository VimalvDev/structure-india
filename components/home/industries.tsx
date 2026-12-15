import { industries } from "@/lib/data/services"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

/** Two-column numbered index, hairline rows only. */
export default function Industries() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <Label>06 // Sectors</Label>
          <h2 className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
            Critical infrastructure sectors served.
          </h2>
        </Reveal>
        <Stagger as="ol" className="grid gap-x-10 border-t border-line-strong sm:grid-cols-2 lg:col-span-8">
          {industries.map((ind, i) => (
            <StaggerItem as="li" key={ind.name} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5">
              <span className="pt-0.5 font-mono text-[13px] tabular-nums text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[17px] text-ink">{ind.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{ind.note}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
