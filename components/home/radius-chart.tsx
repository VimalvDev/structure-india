"use client"

import { motion } from "framer-motion"
import { EASE } from "@/lib/motion"

type Series = { name: string; points: [number, number][]; accent?: boolean }

/** Protection radius vs mast height, NF C 17-102 Level IV. Drawn on the night surface. */
export default function RadiusChart({ series, highlight }: { series: Series[]; highlight?: { h: number; r: number } }) {
  const W = 560
  const H = 300
  const pad = { l: 40, r: 16, t: 16, b: 32 }
  const xMax = 20
  const yMax = 120
  const x = (h: number) => pad.l + (h / xMax) * (W - pad.l - pad.r)
  const y = (r: number) => H - pad.b - (r / yMax) * (H - pad.t - pad.b)
  const path = (pts: [number, number][]) => pts.map(([h, r], i) => `${i ? "L" : "M"}${x(h).toFixed(1)} ${y(r).toFixed(1)}`).join(" ")

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="rc-t">
        <title id="rc-t">
          Protection radius against mast height at protection level IV.
          {highlight && ` Stormflash 60 reaches ${highlight.r} metres at a ${highlight.h} metre mast.`}
        </title>
        <g style={{ fontFamily: "var(--font-code)" }} className="text-[11px]">
          {[0, 40, 80, 120].map((r) => (
            <g key={r}>
              <line x1={pad.l} x2={W - pad.r} y1={y(r)} y2={y(r)} stroke="#EFE9DE" strokeOpacity={r === 0 ? 0.2 : 0.07} />
              <text x={pad.l - 8} y={y(r) + 4} textAnchor="end" fill="#8A847A">{r}</text>
            </g>
          ))}
          {[2, 5, 10, 15, 20].map((h) => (
            <text key={h} x={x(h)} y={H - 10} textAnchor="middle" fill="#8A847A">{h} m</text>
          ))}
        </g>

        {series.map((s, i) => (
          <motion.path
            key={s.name}
            d={path(s.points)}
            fill="none"
            stroke={s.accent ? "#E8731A" : "#8A847A"}
            strokeWidth={s.accent ? 2.5 : 1.75}
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.15 }}
          />
        ))}

        {highlight && (
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }}
          transition={{ duration: 0.4, delay: 1.2 }}
        >
          <line x1={x(highlight.h)} x2={x(highlight.h)} y1={y(highlight.r)} y2={y(0)} stroke="#E8731A" strokeOpacity="0.35" strokeDasharray="3 3" />
          <circle cx={x(highlight.h)} cy={y(highlight.r)} r="5" fill="#12110F" stroke="#E8731A" strokeWidth="2" />
        </motion.g>
        )}
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-dim-3">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-2">
            <span className={`h-0.5 w-4 rounded-full ${s.accent ? "bg-ash-orange" : "bg-dim-3"}`} aria-hidden="true" />
            {s.name}
          </span>
        ))}
        <span>Protection radius in metres, level IV, NF C 17-102 (2011)</span>
      </figcaption>
    </figure>
  )
}
