import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getProduct } from "@/lib/data/products"
import EseComparison from "@/components/home/ese-comparison"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

/** Mast heights (m) offered in the switcher. */
const MAST_HEIGHTS = [5, 10, 20]

/** [Level I, II, III, IV] radius per mast height, read from the product's NF C 17-102 spec table. */
function radiusRows(slug: string): number[][] {
  const rows = new Map(getProduct(slug)?.specTables[0]?.rows.map((r) => [Number(r[0]), r.slice(1, 5).map(Number)]))
  return MAST_HEIGHTS.map((h) => {
    const row = rows.get(h)
    // Fails the build rather than showing a wrong radius if the spec table loses a mast height.
    if (!row || row.length !== 4 || row.some(Number.isNaN)) throw new Error(`${slug}: no radius row for h = ${h} m`)
    return row
  })
}

const SF60 = "stormflash-60-ese-air-terminal"
const SF15 = "stormflash-15-ese-air-terminal"

/** Full-bleed matte band: editorial header, side-by-side ESE model comparison, flash-counter strip. */
export default function Stormflash() {
  return (
    <section className="w-full bg-night py-20 text-white lg:py-24 short:py-14">
      <div className="container-site">
        <EseComparison
          heights={MAST_HEIGHTS}
          header={
            <div className="lg:col-span-7">
              <Label dark>05 // Lightning Protection</Label>
              <h2 className="mt-5 text-[34px] leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[56px] short:text-5xl">
                Up to 107 m protection radius <span className="text-[#7A7A7A]">from a single ESE terminal.</span>
              </h2>
            </div>
          }
          models={[
            {
              href: `/products/${SF60}`,
              index: "01",
              role: "HIGH COVERAGE",
              name: "Ash® Stormflash 60",
              dt: "60 µs",
              accent: true,
              radii: radiusRows(SF60),
              specs: [
                ["Impulse rating", "70 kA (8/20 µs)"],
                ["Body material", "304L (Inox) stainless steel"],
                ["Warranty & standard", "20 years · NF C 17-102 (2011)"],
              ],
            },
            {
              href: `/products/${SF15}`,
              index: "02",
              role: "TARGETED COVERAGE",
              name: "Ash® Stormflash 15",
              dt: "15 µs",
              accent: false,
              radii: radiusRows(SF15),
              specs: [
                ["Operation", "100% autonomous (zero battery)"],
                ["Body material", "304L (Inox) stainless steel"],
                ["Warranty & standard", "20 years · NF C 17-102 (2011)"],
              ],
            },
          ]}
        />

        <Reveal className="flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between md:gap-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-white/45">COMPANION HARDWARE</p>
            <p className="mt-1.5 font-medium text-white">Ash® Lightning Flash Counter (Flashcount)</p>
          </div>
          <p className="font-mono text-xs tabular-nums text-white/50">IP 65 enclosure · 100 kA rated · 6-digit electro-mechanical · Self-powered</p>
          <Link href="/products/lightning-flash-counter" className="link-arrow shrink-0 text-white decoration-white/30">
            View specifications <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
