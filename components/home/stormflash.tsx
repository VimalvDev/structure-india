import Link from "next/link"
import { getProduct } from "@/lib/data/products"
import RadiusChart from "@/components/home/radius-chart"
import { Label } from "@/components/shared/earth-mark"
import CountUp from "@/components/motion/count-up"
import RevealImage from "@/components/motion/reveal-image"
import { Reveal } from "@/components/motion/reveal"

/** Mast height (m) → protection radius (m) pairs from a Stormflash spec table, up to a 20 m mast. */
function radiusSeries(slug: string): [number, number][] {
  const rows = getProduct(slug)?.specTables[0]?.rows ?? []
  return rows.map((r) => [Number(r[0]), Number(r[4])] as [number, number]).filter(([h]) => h <= 20)
}

export default function Stormflash() {
  const sf60 = radiusSeries("stormflash-60-ese-air-terminal")
  const sf15 = radiusSeries("stormflash-15-ese-air-terminal")
  const at5 = sf60.find(([h]) => h === 5)

  return (
    <section className="bg-night py-24 text-dim lg:py-32">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <Label dark>Lightning protection</Label>
            <h2 className="mt-4 text-[32px] leading-[1.1] sm:text-[40px] lg:text-[48px]">
              One terminal covers a radius of more than 100 metres
            </h2>
            <p className="mt-5 text-[17px] leading-[1.65] text-dim-2">
              Stormflash early streamer emission terminals send up a leader before a plain rod would, so fewer
              terminals cover more roof. 304L stainless steel, no battery or power supply, certified to NF C 17-102
              (2011) and UNE 21186:2011.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="relative mt-10 aspect-[16/10] overflow-hidden rounded-xl">
            <RevealImage
              src="/img/bg.png"
              alt="Stormflash ESE air terminal on a factory roof with copper down conductors"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:self-center">
          <div className="rounded-2xl border border-white/[0.08] bg-night-2 p-5 sm:p-8">
            {at5 && (
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-sm text-dim-2">Protection radius by mast height</p>
                <p className="text-right">
                  <CountUp
                    value={at5[1]}
                    suffix=" m"
                    duration={1.4}
                    className="font-mono text-[32px] font-medium tabular-nums text-dim"
                  />
                  <span className="block text-[13px] text-dim-3">Stormflash 60 on a {at5[0]} m mast</span>
                </p>
              </div>
            )}
            <div className="mt-6">
              <RadiusChart
                highlight={at5 ? { h: at5[0], r: at5[1] } : undefined}
                series={[
                  { name: "Stormflash 15", points: sf15 },
                  { name: "Stormflash 60", points: sf60, accent: true },
                ]}
              />
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/products/stormflash-60-ese-air-terminal" className="btn btn-light">
              Stormflash 60 specifications
            </Link>
            <Link href="/products/stormflash-15-ese-air-terminal" className="btn btn-ghost-light">
              Stormflash 15
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
