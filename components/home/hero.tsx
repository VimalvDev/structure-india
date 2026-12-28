"use client"

import * as React from "react"
import Link from "next/link"
import { m, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import MediaSlot from "@/components/shared/media-slot"
import { media } from "@/lib/data/media"
import { site } from "@/lib/site"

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
    <section ref={heroRef} id="home-hero" aria-label="Introduction" className="relative w-full bg-paper max-md:min-h-[max(100svh,680px)] md:h-[100svh] md:min-h-[680px]">
      <m.div
        style={{ clipPath }}
        className="relative isolate flex min-h-[inherit] w-full flex-col overflow-hidden bg-night text-white md:h-full"
      >
        <m.div style={{ scale }} className="absolute inset-0 -z-10">
          <MediaSlot media={media.hero} sizes="100vw" eager className="object-[60%_center] md:object-[65%_center]" />
        </m.div>
        {/* Even scrim so the photo stays natural edge to edge; the top fade only backs the transparent navbar */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/35" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-black/35 to-transparent" />

        <div className="container-hero relative flex flex-1 flex-col justify-center pb-12 pt-24 lg:pt-32">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
              Structure India · Est. {site.founded} · ISO 9001:2015
            </p>
            <h1 className="mt-5 text-4xl font-normal leading-[1.06] tracking-[-0.03em] sm:text-5xl sm:font-medium lg:text-[62px] xl:text-[68px]">
              Engineered earthing &amp; <br className="hidden sm:block" />
              lightning protection for <br className="hidden sm:block" />
              critical infrastructure.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-[17px]">
              Maintenance-free Ash® chemical earthing systems and Stormflash ESE lightning protection—manufactured in Ghaziabad and executed turnkey nationwide.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 whitespace-nowrap">
              <Link href="/products" className="btn btn-primary">
                View products <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact?type=quote" className="link-arrow text-sm text-white/80 decoration-white/30 hover:text-white">
                Request a quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="absolute bottom-10 right-16 hidden text-right lg:block xl:right-20">
            <p className="text-xl font-medium tracking-[-0.02em] text-white/90">Ash® Earthing</p>
            <p className="mt-1 font-mono text-[10px] text-white/50">IS 3043 · NF C 17-102</p>
          </div>
        </div>
      </m.div>
    </section>
  )
}
