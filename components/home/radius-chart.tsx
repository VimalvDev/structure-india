"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { EASE } from "@/lib/motion"

type Pts = [h: number, r: number][]

const W = 600
const H = 180
const pad = { l: 48, r: 12, t: 12, b: 30 }
const xMax = 20
const yMax = 120
const x = (h: number) => pad.l + (h / xMax) * (W - pad.l - pad.r)
const y = (r: number) => H - pad.b - (r / yMax) * (H - pad.t - pad.b)
const path = (pts: Pts) => pts.map(([h, r], i) => `${i ? "L" : "M"}${x(h).toFixed(1)} ${y(r).toFixed(1)}`).join(" ")

/**
 * Protection radius vs mast height, NF C 17-102 Level IV, on the dark surface.
 * Hover, click or focus a mast height to read the radius at that height.
 * Points follow the Stormflash 60 table; Stormflash 15 is shown only where its table lists that height (it has no 15 m row).
 */
export default function RadiusPanel({ sf60, sf15, initialHeight = 5 }: { sf60: Pts; sf15: Pts; initialHeight?: number }) {
  const [pinned, setPinned] = React.useState(initialHeight)
  const [hover, setHover] = React.useState<number | null>(null)
  const h = hover ?? pinned
  const r60 = sf60.find(([mh]) => mh === h)?.[1]
  const r15 = sf15.find(([mh]) => mh === h)?.[1]
  const heights = sf60.map(([mh]) => mh)

  return (
    <div className="flex flex-col justify-between gap-6 border-t border-white/12 pt-6 lg:h-[400px] short:h-[380px]">
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">Radius vs. mast height · Level IV</p>
        <p className="text-right" aria-live="polite">
          <span className="block text-4xl font-semibold tabular-nums tracking-tight text-white sm:text-5xl">{r60} m</span>
          <span className="mt-1 block text-[13px] text-dim-3">
            <span className="whitespace-nowrap">Ash® Stormflash 60 · {h} m mast</span>
            {r15 !== undefined && <span className="hidden sm:inline"> · Ash® Stormflash 15: {r15} m</span>}
          </span>
        </p>
      </div>

      <div className="lg:min-h-0 lg:flex-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full lg:h-full" role="group" aria-labelledby="rc-t">
          {/* <title> must get one string child, or React 19 throws a hydration mismatch */}
          <title id="rc-t">{`Protection radius against mast height at protection level IV. Choose a mast height to read the radius.`}</title>
          {/* Axis text is in viewBox units; phones scale the chart to ~half, so they get double-size labels */}
          <g style={{ fontFamily: "var(--font-code)" }} className="text-[20px] sm:text-[11px]">
            {[0, 40, 80, 120].map((r) => (
              <g key={r}>
                <line x1={pad.l} x2={W - pad.r} y1={y(r)} y2={y(r)} stroke="#EDEDED" strokeOpacity={r === 0 ? 0.2 : 0.07} />
                <text x={pad.l - 8} y={y(r) + 4} textAnchor="end" fill="#8A8A8A">{r}</text>
              </g>
            ))}
            {[2, 5, 10, 15, 20].map((mh) => (
              <text key={mh} x={x(mh)} y={H - 6} textAnchor={mh === xMax ? "end" : "middle"} fill={mh === h ? "#EDEDED" : "#8A8A8A"}>{mh} m</text>
            ))}
          </g>

          {[
            { pts: sf15, accent: false },
            { pts: sf60, accent: true },
          ].map((s, i) => (
            <motion.path
              key={i}
              d={path(s.pts)}
              fill="none"
              stroke={s.accent ? "#E8731A" : "#8A8A8A"}
              strokeWidth={s.accent ? 2.5 : 1.75}
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.15 }}
            />
          ))}

          {/* Selected height: drop line and a marker on each series */}
          {r60 !== undefined && (
            <g className="pointer-events-none">
              <line x1={x(h)} x2={x(h)} y1={y(r60)} y2={y(0)} stroke="#E8731A" strokeOpacity="0.35" strokeDasharray="3 3" />
              {r15 !== undefined && <circle cx={x(h)} cy={y(r15)} r="4" fill="#0B0B0B" stroke="#8A8A8A" strokeWidth="1.5" />}
              <circle cx={x(h)} cy={y(r60)} r="5" fill="#0B0B0B" stroke="#E8731A" strokeWidth="2" />
            </g>
          )}

          {/* One hit band per mast height, split at the midpoints between neighbours */}
          <g onMouseLeave={() => setHover(null)}>
            {heights.map((mh, i) => {
              const left = i === 0 ? pad.l : (x(heights[i - 1]) + x(mh)) / 2
              const right = i === heights.length - 1 ? W - pad.r : (x(mh) + x(heights[i + 1])) / 2
              const choose = () => setPinned(mh)
              return (
                <rect
                  key={mh}
                  x={left}
                  y={pad.t}
                  width={right - left}
                  height={H - pad.t - pad.b}
                  fill="transparent"
                  role="button"
                  tabIndex={0}
                  aria-pressed={mh === pinned}
                  aria-label={`${mh} metre mast`}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setHover(mh)}
                  onClick={choose}
                  onFocus={choose}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      choose()
                    }
                  }}
                />
              )
            })}
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-dim-3">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-dim-3" aria-hidden="true" />
          Ash® Stormflash 15
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-ash-orange" aria-hidden="true" />
          Ash® Stormflash 60
        </span>
        <span>Radius in metres · Level IV · NF C 17-102 (2011)</span>
      </div>
    </div>
  )
}
