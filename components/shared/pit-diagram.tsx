"use client"

import { motion } from "framer-motion"
import { EASE } from "@/lib/motion"


export const pitCallouts = [
  { y: 100, x0: 266, t: "Chamber cover", s: "Terminal stays accessible for testing" },
  { y: 200, x0: 214, t: "ISI-marked G.I. or copper pipe", s: "Outer shell of the electrode" },
  { y: 290, x0: 202, t: "Conductive compound core", s: "Inner pipe/copper strip packed with C.C.M." },
  { y: 380, x0: 246, t: "Ash® backfill compound", s: "Holds moisture, not water-soluble" },
  { y: 470, x0: 286, t: "Native soil", s: "Never touches the electrode itself" },
]

/**
 * Cross-section of an Ash® chemical earthing pit. Indicative proportions, not to scale.
 * Builds up layer by layer when it scrolls into view.
 */
export default function PitDiagram({ className = "" }: { className?: string }) {
  const label = "fill-ink text-[13px] font-medium"
  const sub = "fill-ink-faint text-[12px]"
  const v = (delay: number) => ({
    initial: { opacity: 0, y: 6 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -15% 0px" },
    transition: { duration: 0.45, ease: EASE, delay },
  })

  return (
    <div className={className}>
      <svg
        viewBox="0 0 600 600"
        role="img"
        aria-labelledby="pit-title pit-desc"
        className="h-auto w-full"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <title id="pit-title">Cross-section of an Ash® chemical earthing pit</title>
        <desc id="pit-desc">
          The electrode stands vertically in a 6 to 8 inch bore filled with Ash backfill compound, so the pipe
          never touches the native soil. A chamber cover at ground level keeps the terminal accessible for testing.
        </desc>
        <defs>
          <pattern id="soil" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#EDE5D8" />
            <circle cx="3" cy="4" r="1.1" fill="#D3C4AC" />
            <circle cx="10" cy="10" r="0.9" fill="#DCCFBA" />
          </pattern>
          <pattern id="bfc" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#3A342C" />
            <circle cx="2" cy="2" r="0.9" fill="#5A5248" />
            <circle cx="6" cy="6" r="0.9" fill="#4A433A" />
          </pattern>
        </defs>

        <motion.g {...v(0)}>
          <rect x="0" y="120" width="600" height="480" fill="url(#soil)" />
          <line x1="0" y1="120" x2="600" y2="120" stroke="#111111" strokeWidth="1.5" />
          <text x="12" y="140" className={sub}>Ground level</text>
        </motion.g>

        <motion.g {...v(0.1)}>
          <rect x="150" y="120" width="96" height="430" fill="url(#bfc)" />
          <path d="M150 550 Q198 572 246 550" fill="url(#bfc)" />
        </motion.g>

        <motion.g {...v(0.2)}>
          <rect x="130" y="104" width="136" height="16" rx="2" fill="#111111" />
          <rect x="182" y="132" width="32" height="400" fill="#B9BEC5" stroke="#111111" strokeWidth="1.2" />
          <rect x="194" y="140" width="8" height="384" fill="#E8731A" />
          <rect x="191" y="98" width="14" height="36" fill="#E8731A" stroke="#111111" strokeWidth="1.2" />
          <circle cx="198" cy="108" r="3" fill="#111111" />
          <path d="M191 108 H40" stroke="#0F7A3E" strokeWidth="5" />
          <text x="40" y="94" className={sub}>To panel or equipment</text>
        </motion.g>

        <motion.g {...v(0.3)}>
          <line x1="112" y1="132" x2="112" y2="532" stroke="#111111" strokeWidth="1" />
          <line x1="104" y1="132" x2="120" y2="132" stroke="#111111" strokeWidth="1" />
          <line x1="104" y1="532" x2="120" y2="532" stroke="#111111" strokeWidth="1" />
          <text x="100" y="336" textAnchor="end" className={label}>2 or 3 m</text>
          <line x1="150" y1="580" x2="246" y2="580" stroke="#111111" strokeWidth="1" />
          <line x1="150" y1="573" x2="150" y2="587" stroke="#111111" strokeWidth="1" />
          <line x1="246" y1="573" x2="246" y2="587" stroke="#111111" strokeWidth="1" />
          <text x="258" y="584" className={sub}>6–8″ bore</text>
        </motion.g>

        {pitCallouts.map((c, i) => (
          <motion.g key={c.t} {...v(0.4 + i * 0.06)}>
            <line x1={c.x0} y1={c.y} x2="318" y2={c.y} stroke="#111111" strokeWidth="1" />
            <circle cx={c.x0} cy={c.y} r="3" fill="#111111" />
            <circle cx="330" cy={c.y} r="11" fill="#111111" />
            <text x="330" y={c.y + 4} textAnchor="middle" className="fill-white text-[12px] font-medium">
              {i + 1}
            </text>
            <g className="hidden sm:inline">
              <text x="348" y={c.y - 2} className={label}>{c.t}</text>
              <text x="348" y={c.y + 14} className={sub}>{c.s}</text>
            </g>
          </motion.g>
        ))}
      </svg>

      {/* On small screens the SVG text would drop below 11px, so the callouts become a legend */}
      <ol className="mt-4 space-y-2 sm:hidden">
        {pitCallouts.map((c, i) => (
          <li key={c.t} className="grid grid-cols-[24px_1fr] gap-2 text-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[11px] font-medium text-surface">
              {i + 1}
            </span>
            <span>
              <span className="font-medium text-ink">{c.t}</span>
              <span className="text-ink-muted"> · {c.s}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
