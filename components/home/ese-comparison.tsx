"use client"

import * as React from "react"
import Link from "next/link"
import { m } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { EASE } from "@/lib/motion"

export type EseModel = {
  href: string
  index: string
  role: string
  name: string
  dt: string
  accent: boolean
  /** One row per entry in `heights`: [Level I, II, III, IV] radius in metres */
  radii: number[][]
  specs: [string, string][]
}

const LEVELS = ["Level I", "Level II", "Level III", "Level IV"]

/** Mast-height switcher; both model columns below read the same selection. */
function MastSwitcher({ heights, value, onChange }: { heights: number[]; value: number; onChange: (i: number) => void }) {
  return (
    <div className="mt-6 flex items-center gap-4 font-mono text-xs">
      <span className="text-white/40">MAST HEIGHT:</span>
      {heights.map((h, i) => (
        <button
          key={h}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className={`relative pb-1.5 tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange ${i === value ? "text-white" : "text-white/45 hover:text-white/80"}`}
        >
          {h} m
          {i === value && <m.span layoutId="ese-mast-underline" className="absolute inset-x-0 bottom-0 h-px bg-white" transition={{ duration: 0.35, ease: EASE }} />}
        </button>
      ))}
    </div>
  )
}

/** Swaps a figure with a short fade; the caller fixes the width so nothing around it moves. */
function Figure({ value }: { value: string }) {
  return (
    <m.span key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: EASE }} className="inline-block">
      {value}
    </m.span>
  )
}

function ModelColumn({ model, heights, hIdx, className = "" }: { model: EseModel; heights: number[]; hIdx: number; className?: string }) {
  const row = model.radii[hIdx]
  return (
    <Reveal className={`py-10 lg:py-12 ${className}`}>
      <div className="flex items-center justify-between gap-4 font-mono">
        <span className="text-[11px] tracking-[0.12em] text-white/45">
          MODEL {model.index} · {model.role}
        </span>
        <span className={`whitespace-nowrap text-xs tabular-nums ${model.accent ? "text-ash-orange" : "text-white/60"}`}>ΔT = {model.dt}</span>
      </div>
      <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">{model.name}</h3>

      <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1" aria-live="polite">
        <span className={`min-w-[5ch] font-mono text-5xl font-medium tracking-[-0.03em] tabular-nums sm:text-6xl ${model.accent ? "text-white" : "text-white/90"}`}>
          <Figure value={`${row[3]} m`} />
        </span>
        <span className="font-mono text-xs tabular-nums text-white/45">Level IV radius at {heights[hIdx]} m mast</span>
      </div>

      <dl className="mt-8 grid grid-cols-4 gap-4 border-t border-white/10 pt-6 font-mono tabular-nums">
        {LEVELS.map((l, i) => (
          <div key={l}>
            <dt className="whitespace-nowrap text-[10px] tracking-[0.08em] text-white/40">{l.toUpperCase()}</dt>
            <dd className="mt-1.5 text-base text-white/90">
              <Figure value={`${row[i]} m`} />
            </dd>
          </div>
        ))}
      </dl>

      <dl className="mt-8 divide-y divide-white/10 border-y border-white/10 text-sm">
        {model.specs.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 py-3">
            <dt className="text-white/50">{k}</dt>
            <dd className="text-right text-white/85">{v}</dd>
          </div>
        ))}
      </dl>

      <Link href={model.href} className="link-arrow mt-8 text-white decoration-white/30">
        View {model.name} specifications <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Reveal>
  )
}

/** Header right column (copy + switcher) and the two model columns, sharing one mast-height state. */
export default function EseComparison({ heights, models, header }: { heights: number[]; models: [EseModel, EseModel]; header: React.ReactNode }) {
  // Default: the 5 m reference mast the catalogue quotes.
  const [hIdx, setHIdx] = React.useState(Math.max(0, heights.indexOf(5)))
  return (
    <>
      <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
        {header}
        <div className="flex flex-col justify-end lg:col-span-5 lg:items-end">
          <p className="max-w-md text-sm leading-relaxed text-white/60 lg:text-right">
            Autonomous 304L stainless steel Early Streamer Emission terminals engineered to NF C 17-102 (2011) and UNE 21186:2011—requiring zero batteries or external power.
          </p>
          <MastSwitcher heights={heights} value={hIdx} onChange={setHIdx} />
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 divide-y divide-white/12 border-y border-white/12 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <ModelColumn model={models[0]} heights={heights} hIdx={hIdx} className="lg:pr-12" />
        <ModelColumn model={models[1]} heights={heights} hIdx={hIdx} className="lg:pl-12" />
      </div>
    </>
  )
}
