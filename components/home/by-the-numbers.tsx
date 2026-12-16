import { site } from "@/lib/site"
import { Label } from "@/components/shared/earth-mark"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

const stats = [
  { n: "20+", unit: "yrs", t: "Manufacturing record", d: `Earthing systems manufactured in Ghaziabad since ${site.founded}.` },
  { n: "IS 3043", unit: "", t: "Code compliant", d: "Electrodes manufactured to the Indian code of practice for earthing." },
  { n: "99%+", unit: "Cu", t: "Verified copper purity", d: "Electrolytic copper flats independently lab-tested for maximum conductivity." },
  { n: "10", unit: "yrs", t: "ESE warranty", d: "Manufacturer warranty on every Ash® ESE air terminal." },
]

export default function ByTheNumbers() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="container-site">
        <Label>02 // Performance</Label>
        <Stagger as="dl" className="mt-10 grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-8 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.t} className="flex flex-col">
              {/* dt must come first inside a <dl> group; `order` puts the figure on top visually */}
              <dt className="order-2 mt-5 text-[15px] font-semibold text-ink">{s.t}</dt>
              <dd className="order-1 border-b border-dashed border-line-strong pb-5 text-4xl font-semibold tabular-nums tracking-tight text-ink sm:text-5xl md:text-6xl">
                {s.n}
                {s.unit && <span className="ml-1 text-xl font-medium text-ink-quiet sm:text-2xl md:text-3xl">{s.unit}</span>}
              </dd>
              <dd className="order-3 mt-1.5 text-sm leading-relaxed text-ink-muted">{s.d}</dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
