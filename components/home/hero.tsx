import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import MediaSlot from "@/components/shared/media-slot"
import { media } from "@/lib/data/media"
import { site } from "@/lib/site"

const capabilities = ["Chemical Earthing Systems", "Ash® Stormflash ESE Protection", "Turnkey EPC Execution"]

/**
 * Full-bleed hero: square top, edge to edge, only the bottom corners curved, a slim white strip beneath.
 * The Home header floats over it and uses the same `.container-hero` (see components/layout/header.tsx).
 */
export default function Hero() {
  return (
    <section aria-label="Introduction" className="w-full pb-4 md:pb-5">
      <div className="relative isolate flex min-h-[calc(100svh-16px)] w-full flex-col overflow-hidden rounded-b-[28px] rounded-t-none bg-night text-white md:rounded-b-[44px] lg:h-[calc(100dvh-20px)] lg:max-h-[1040px] lg:min-h-[620px]">
        <MediaSlot media={media.hero} sizes="100vw" eager className="-z-10 object-[60%_center] md:object-[65%_center]" />
        {/* Scrims: top/bottom vignette for the nav and bottom bar; overall dim on mobile, left-to-right on desktop */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-transparent to-black/75" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-black/55 md:bg-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/40 md:to-black/20"
        />

        <div className="container-hero hero-body flex-1 pb-8 pt-24 md:pb-10 lg:pt-28">
          <div className="[grid-area:head]">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">
              Structure India · Est. {site.founded} · ISO 9001:2015
            </p>
            <h1 className="mt-5 max-w-[19ch] text-4xl font-semibold leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[clamp(3rem,5vw,5rem)]">
              Engineered earthing &amp; lightning protection for critical infrastructure.
            </h1>
          </div>

          <div className="mt-6 [grid-area:sum] md:mt-0 md:border-t md:border-white/10 md:pl-8 md:pt-6">
            <p className="max-w-md text-base leading-[1.55] text-white/85 sm:text-lg">
              Maintenance-free Ash® chemical earthing electrodes, mineral backfill compounds, and Ash® Stormflash ESE arresters. Manufactured in Ghaziabad under ISO 9001, 14001 &amp; 45001 quality systems, independently lab-tested, and executed turnkey nationwide.
            </p>
            <Link href="/products" className="btn btn-primary mt-6">
              View products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul
            aria-label="Capabilities"
            className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-[13px] text-white/80 [grid-area:caps] sm:gap-x-10 sm:text-[15px] md:content-end md:pb-3.5 md:pt-6"
          >
            {capabilities.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="text-white/50" aria-hidden="true">+</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
