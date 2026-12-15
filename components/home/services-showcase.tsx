"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { services } from "@/lib/data/services"
import { media, type Media } from "@/lib/data/media"
import MediaSlot from "@/components/shared/media-slot"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"
import { EASE } from "@/lib/motion"

const photos: Record<string, Media> = {
  "soil-testing": media.soilTesting,
  design: media.design,
  installation: media.electrodes,
  lightning: media.lightning,
  amc: media.amc,
}

export default function ServicesShowcase() {
  const [active, setActive] = React.useState(0)
  const s = services[active]

  return (
    <section className="bg-night py-24 text-dim lg:py-32">
      <div className="container-hero">
        <Reveal className="grid gap-6 border-b border-white/[0.12] pb-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Label dark>03 // Services</Label>
            <h2 className="mt-4 text-[40px] leading-[1] tracking-[-0.03em] text-white sm:text-[56px] lg:text-[72px]">
              Turnkey services
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-dim-2 lg:col-span-4 lg:col-start-9">
            Direct material supply, or turnkey EPC execution from soil resistivity survey to commissioning
            verification—delivered by in-house execution teams with zero subcontracting.
          </p>
        </Reveal>

        <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <ol className="lg:col-span-7">
            {services.map((sv, i) => {
              const on = i === active
              return (
                <li key={sv.id} className="border-b border-white/[0.12]">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="service-preview"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-baseline gap-5 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange lg:gap-8 lg:py-8"
                  >
                    <span className={`font-mono text-sm tabular-nums transition-colors ${on ? "text-ash-orange" : "text-dim-3"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-2xl font-medium tracking-[-0.02em] transition-colors duration-200 sm:text-[32px] ${
                        on ? "text-white" : "text-white/45 group-hover:text-white/75"
                      }`}
                    >
                      {sv.title}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <div id="service-preview" aria-live="polite" className="self-start lg:sticky lg:top-28 lg:col-span-5 lg:mt-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-night-2">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={s.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <MediaSlot media={photos[s.id]} sizes="(min-width:1024px) 40vw, 100vw" />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-6 min-h-[3.4em] text-[17px] leading-[1.65] text-dim-2">{s.summary}</p>
            <Link
              href={`/services#${s.id}`}
              className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-white underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-ash-orange"
            >
              Scope and deliverables <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
