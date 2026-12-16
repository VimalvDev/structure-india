"use client"

import * as React from "react"
import Link from "next/link"
import { m, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import MediaSlot from "@/components/shared/media-slot"
import { media } from "@/lib/data/media"
import { site } from "@/lib/site"

const capabilities = ["Chemical Earthing Systems", "Ash® Stormflash ESE Protection", "Turnkey EPC Execution"]

/** End-of-scrub frame per breakpoint: side inset and corner radius in px. */
function frameFor(width: number) {
  if (width >= 1280) return { inset: 28, radius: 36 }
  if (width >= 1024) return { inset: 24, radius: 32 }
  if (width >= 640) return { inset: 16, radius: 24 }
  return { inset: 10, radius: 20 }
}

/**
 * Full-bleed, square-cornered hero at rest. Scrolling the first 55% of it clips the outer frame inward to a
 * rounded card over the light page; scrolling back restores it. Only the clip and the photo's scale are
 * scrubbed (motion values, no re-renders); the copy never moves or resizes.
 * The Home header floats over it and uses the same `.container-hero` (see components/layout/header.tsx).
 */
export default function Hero() {
  const heroRef = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "55% start"] })

  // SSR-safe: zero until the client effect measures, which matches progress 0 anyway, so no hydration diff
  const maxInset = useMotionValue(0)
  const maxRadius = useMotionValue(0)
  const maxScale = useMotionValue(0)

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const measure = () => {
      const f = reduce.matches ? { inset: 0, radius: 0 } : frameFor(window.innerWidth)
      maxInset.set(f.inset)
      maxRadius.set(f.radius)
      maxScale.set(reduce.matches ? 0 : 0.05)
    }
    measure()
    window.addEventListener("resize", measure)
    reduce.addEventListener("change", measure)
    return () => {
      window.removeEventListener("resize", measure)
      reduce.removeEventListener("change", measure)
    }
  }, [maxInset, maxRadius, maxScale])

  const inset = useTransform(() => scrollYProgress.get() * maxInset.get())
  const radius = useTransform(() => scrollYProgress.get() * maxRadius.get())
  const scale = useTransform(() => 1 + scrollYProgress.get() * maxScale.get())
  const clipPath = useMotionTemplate`inset(0px ${inset}px 0px ${inset}px round ${radius}px)`

  return (
    <section ref={heroRef} aria-label="Introduction" className="relative w-full bg-paper">
      <m.div
        style={{ clipPath }}
        className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-night text-white lg:h-[100dvh] lg:max-h-[1040px] lg:min-h-[620px]"
      >
        <m.div style={{ scale }} className="absolute inset-0 -z-10">
          <MediaSlot media={media.hero} sizes="100vw" eager className="object-[60%_center] md:object-[65%_center]" />
        </m.div>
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
      </m.div>
    </section>
  )
}
