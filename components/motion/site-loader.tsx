"use client"

import * as React from "react"
import Image from "next/image"
import { animate, AnimatePresence, m } from "framer-motion"
import { EASE_IN_OUT } from "@/lib/motion"
import { site } from "@/lib/site"

/** First-visit loader. Server-rendered so it covers the first paint; `.site-loader` CSS hides it when skipped (script in app/layout.tsx) or if JS never runs. */
export default function SiteLoader() {
  const bar = React.useRef<HTMLDivElement>(null)
  const count = React.useRef<HTMLSpanElement>(null)
  const [phase, setPhase] = React.useState<"visible" | "exiting" | "skipped">("visible")

  React.useLayoutEffect(() => {
    const root = document.documentElement
    const skipped = "siteLoaded" in root.dataset
    const unlock = () => root.style.removeProperty("overflow")
    let cancelled = false
    if (!skipped) root.style.overflow = "hidden"

    const progress = animate(0, 100, {
      duration: skipped ? 0 : 0.75,
      ease: EASE_IN_OUT,
      onUpdate: (v) => {
        if (bar.current) bar.current.style.scale = `${v / 100} 1`
        if (count.current) count.current.textContent = String(Math.round(v)).padStart(2, "0")
      },
      onComplete: async () => {
        // AnimatePresence cannot run the exit until LazyMotion's features have arrived
        await import("./features").catch(() => {})
        await new Promise((r) => setTimeout(r, skipped ? 0 : 100))
        if (cancelled) return
        unlock()
        setPhase(skipped ? "skipped" : "exiting")
      },
    })
    return () => {
      cancelled = true
      progress.stop()
      unlock()
    }
  }, [])

  // Hidden from the start, so there is no exit to play
  if (phase === "skipped") return null
  return (
    <AnimatePresence>
      {phase === "visible" && (
        <m.div
          aria-hidden="true"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: EASE_IN_OUT }}
          className="site-loader fixed inset-0 z-[100] flex h-[100dvh] touch-none flex-col justify-between bg-night p-6 text-white sm:p-10 lg:p-16"
        >
          <div className="flex items-baseline justify-between gap-4 font-mono">
            <span className="text-[11px] uppercase tracking-[0.14em] text-white/40">Structure India · Est. {site.founded}</span>
            <span ref={count} className="text-xs tabular-nums text-white/60">00</span>
          </div>
          <div className="site-loader-mark flex items-center justify-center gap-4 sm:gap-5">
            <Image src="/ash-logo.png" alt="" width={1912} height={823} loading="eager" className="h-10 w-auto brightness-0 invert sm:h-12" />
            <span className="h-8 w-px bg-white/25 sm:h-9" />
            <span className="whitespace-nowrap text-lg font-semibold tracking-[-0.01em] sm:text-xl">Structure India</span>
          </div>
          <div className="h-px bg-white/10">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-ash-orange" />
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
