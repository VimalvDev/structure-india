import { Check, Minus } from "lucide-react"

const rows = [
  ["Routine maintenance", "Regular watering, salt and charcoal recharged", "None beyond a yearly resistance check"],
  ["Electrode corrosion", "Salt in direct contact corrodes the pipe or plate", "Electrode is isolated from the soil by the compound"],
  ["Resistance over time", "Rises in dry months and as the electrode corrodes", "Stable, with little seasonal change"],
  ["Monsoon", "Salt leaches away with rainwater", "Compound does not dissolve and stays put"],
  ["Pit size", "Large excavation for plate and backfill", "6–8 inch bore to electrode depth"],
  ["Replacement", "Typically re-dug every 3–4 years", "Designed to be installed once"],
] as const

const MinusIcon = () => <Minus className="mt-1 h-4 w-4 shrink-0 text-ash-red" strokeWidth={1.5} aria-hidden="true" />
const CheckIcon = () => <Check className="mt-1 h-4 w-4 shrink-0 text-si-green" strokeWidth={1.5} aria-hidden="true" />

/** Conventional vs Ash. Hairline rows only, no outer box. */
export default function Comparison() {
  return (
    <>
      <table className="hidden w-full text-left md:table">
        <thead>
          <tr className="border-b border-line-strong">
            <th scope="col" className="w-[24%] pb-4 pr-4"><span className="sr-only">Aspect</span></th>
            <th scope="col" className="w-[38%] pb-4 pr-6 text-sm font-medium text-ink-muted">Conventional Salt &amp; Charcoal</th>
            <th scope="col" className="w-[38%] pb-4 text-sm font-semibold text-ink">Ash® Chemical Electrode</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k} className="border-b border-line">
              <th scope="row" className="py-4 pr-4 align-top text-[15px] font-medium text-ink">{k}</th>
              <td className="py-4 pr-6 align-top text-[15px] text-ink-muted"><span className="flex gap-3"><MinusIcon />{a}</span></td>
              <td className="py-4 align-top text-[15px] text-ink"><span className="flex gap-3"><CheckIcon />{b}</span></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: one row per aspect instead of a sideways-scrolling table */}
      <ul className="border-t border-line-strong md:hidden">
        {rows.map(([k, a, b]) => (
          <li key={k} className="border-b border-line py-5">
            <p className="text-[15px] font-medium text-ink">{k}</p>
            <p className="mt-3 flex gap-3 text-sm text-ink-muted"><MinusIcon /><span><span className="sr-only">Conventional: </span>{a}</span></p>
            <p className="mt-2 flex gap-3 text-sm text-ink"><CheckIcon /><span><span className="sr-only">Ash: </span>{b}</span></p>
          </li>
        ))}
      </ul>
    </>
  )
}
