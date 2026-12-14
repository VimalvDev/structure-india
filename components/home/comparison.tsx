import { Check, Minus } from "lucide-react"
import SectionHeading from "@/components/shared/section-heading"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

const rows = [
  ["Routine maintenance", "Regular watering, salt and charcoal recharged", "None beyond a yearly resistance check"],
  ["Electrode corrosion", "Salt in direct contact corrodes the pipe or plate", "Electrode is isolated from the soil by the compound"],
  ["Resistance over time", "Rises in dry months and as the electrode corrodes", "Stable, with little seasonal change"],
  ["Monsoon", "Salt leaches away with rainwater", "Compound does not dissolve and stays put"],
  ["Pit size", "Large excavation for plate and backfill", "6–8 inch bore to electrode depth"],
  ["Replacement", "Typically re-dug every 3–4 years", "Designed to be installed once"],
] as const

const MinusIcon = ({ className = "" }: { className?: string }) => (
  <Minus className={`h-4 w-4 shrink-0 text-ash-red ${className}`} strokeWidth={1.5} aria-hidden="true" />
)
const CheckIcon = ({ className = "" }: { className?: string }) => (
  <Check className={`h-4 w-4 shrink-0 text-si-green ${className}`} strokeWidth={1.5} aria-hidden="true" />
)

export default function Comparison() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading eyebrow="Conventional or Ash" title="What changes when you stop using salt and charcoal" />

        {/* Desktop table: rows settle in one after another */}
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
            <Stagger as="tbody">
              {rows.map(([k, a, b]) => (
                <StaggerItem as="tr" key={k} className="border-b border-line last:border-0">
                  <th scope="row" className="bg-surface px-6 py-4 align-top text-[15px] font-medium text-ink">{k}</th>
                  <td className="bg-surface px-6 py-4 align-top text-[15px] text-ink-muted">
                    <span className="flex gap-3">
                      <MinusIcon className="mt-1" />
                      {a}
                    </span>
                  </td>
                  <td className="bg-surface-alt px-6 py-4 align-top text-[15px] text-ink">
                    <span className="flex gap-3">
                      <CheckIcon className="mt-1" />
                      {b}
                    </span>
                  </td>
                </StaggerItem>
              ))}
            </Stagger>
          </table>
        </Reveal>

        {/* Mobile: one card per row instead of a sideways-scrolling table */}
        <Stagger as="ul" className="mt-10 space-y-3 md:hidden">
          {rows.map(([k, a, b]) => (
            <StaggerItem as="li" key={k} className="rounded-xl border border-line bg-surface p-5">
              <p className="text-[15px] font-medium text-ink">{k}</p>
              <p className="mt-3 flex gap-3 text-sm text-ink-muted">
                <MinusIcon className="mt-0.5" />
                <span><span className="sr-only">Conventional: </span>{a}</span>
              </p>
              <p className="mt-2 flex gap-3 text-sm text-ink">
                <CheckIcon className="mt-0.5" />
                <span><span className="sr-only">Ash: </span>{b}</span>
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
