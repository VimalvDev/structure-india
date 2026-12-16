import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getProduct } from "@/lib/data/products"
import { media } from "@/lib/data/media"
import RadiusPanel from "@/components/home/radius-chart"
import MediaSlot from "@/components/shared/media-slot"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

/** Mast height (m) → Level IV protection radius (m) from a Stormflash spec table, up to a 20 m mast. */
function radiusSeries(slug: string): [number, number][] {
  const rows = getProduct(slug)?.specTables[0]?.rows ?? []
  return rows.map((r) => [Number(r[0]), Number(r[4])] as [number, number]).filter(([h]) => h <= 20)
}

/** Full-bleed dark band: editorial header row, then installation photo beside the radius chart. */
export default function Stormflash() {
  return (
    <section className="w-full bg-night py-20 text-white lg:py-24 short:py-14">
      <div className="container-hero">
        <Reveal className="mb-10 grid gap-8 lg:mb-12 lg:grid-cols-12 lg:items-end short:mb-8">
          <div className="lg:col-span-7">
            <Label dark>05 // Lightning Protection</Label>
            <h2 className="mt-5 text-[34px] leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[56px] short:text-5xl">
              Up to 107 m protection radius <span className="text-dim-3">from a single ESE terminal.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-relaxed text-dim-2">
              304L stainless steel Early Streamer Emission terminals engineered with zero external power requirements—certified to NF C 17-102 (2011) and UNE 21186:2011.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products/stormflash-60-ese-air-terminal" className="btn bg-white text-ink hover:bg-dim">
                Ash® Stormflash 60 specs <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/products/stormflash-15-ese-air-terminal" className="btn bg-white/10 text-white hover:bg-white/15">
                Ash® Stormflash 15
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative aspect-[16/10] overflow-hidden bg-night-2 lg:col-span-6 lg:aspect-auto lg:h-[400px] short:h-[380px]">
            <MediaSlot media={media.lightning} sizes="(min-width:1024px) 50vw, 100vw" className="object-[50%_40%]" />
          </div>
          <div className="lg:col-span-6">
            <RadiusPanel sf60={radiusSeries("stormflash-60-ese-air-terminal")} sf15={radiusSeries("stormflash-15-ese-air-terminal")} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
