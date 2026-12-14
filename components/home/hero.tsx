"use client"

import * as React from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, RotateCcw } from "lucide-react"
import EarthMark from "@/components/shared/earth-mark"
import { site } from "@/lib/site"
import { EASE } from "@/lib/motion"

/* Timeline (seconds from mount). One sequence that explains the product:
   strike → terminal → down conductor → ground → electrode → dissipation. */
const T = {
  flash: 0.55,
  bolt: 0.6,
  conductorSky: 0.82,
  conductorSoil: 1.32,
  electrode: 1.5,
  rings: 1.62,
  labels: 2.1,
}

const COPPER = "#E8731A"
const COPPER_DIM = "#7A4A26"

/* Shared horizontal geometry — both SVGs use a 600-wide viewBox at the same rendered width,
   so the conductor at x=536 lines up across the ground line. */
const X_COND = 536

export default function Hero() {
  const [run, setRun] = React.useState(0)
  // MotionConfig only strips transforms; path drawing and the flash need an explicit check.
  const reduce = useReducedMotion() ?? false

  return (
    <section className="relative overflow-hidden bg-night text-dim" aria-label="Introduction">
      {/* ── Sky ─────────────────────────────────────────────── */}
      <div className="relative">
        <SkyBackdrop run={run} reduce={reduce} />
        <div className="container-site relative grid gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="pt-16 sm:pt-20 lg:col-span-6 lg:self-center lg:py-24">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 text-sm font-medium text-dim-2"
            >
              <EarthMark />
              Ash by Structure India · since {site.founded}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
              className="mt-6 text-[40px] leading-[1.05] text-dim sm:text-[56px] lg:text-[64px]"
            >
              Earthing and lightning protection that keeps working after the monsoon
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
              className="mt-6 max-w-[36rem] text-lg leading-[1.6] text-dim-2"
            >
              Maintenance-free gel earthing electrodes, backfill compound and Stormflash ESE lightning
              arresters. Made in Ghaziabad, tested at CPRI and RDSO, installed across India by our own crews.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.18 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link href="/contact?type=quote" className="btn btn-primary">
                Request a quote
              </Link>
              <Link href="/products" className="btn btn-ghost-light">
                View products <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <div className="relative -mx-4 sm:mx-0 lg:col-span-6 lg:self-end">
            <SkyScene key={`sky-${run}`} reduce={reduce} />
          </div>
        </div>
      </div>

      {/* ── Ground line + soil ──────────────────────────────── */}
      <div className="soil-texture relative border-t border-[#8A847A]/40">
        <div className="container-site grid gap-y-2 lg:grid-cols-12 lg:gap-x-8">
          <div className="order-2 pb-12 pt-8 lg:order-1 lg:col-span-6 lg:py-12">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {[
                [String(site.founded), "Manufacturing earthing systems since"],
                ["IS 3043", "Electrodes made to the Indian code for earthing"],
                ["70 kA", "CPRI impulse test, Stormflash 60"],
                ["20 years", "Warranty on Stormflash ESE terminals"],
              ].map(([k, v], i) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.05 }}
                >
                  <dt className="font-mono text-2xl font-medium tabular-nums text-dim">{k}</dt>
                  <dd className="mt-2 text-[13px] leading-5 text-dim-3">{v}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
          <div className="relative order-1 -mx-4 sm:mx-0 lg:order-2 lg:col-span-6">
            <SoilScene key={`soil-${run}`} reduce={reduce} />
            <button
              type="button"
              onClick={() => setRun((r) => r + 1)}
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-dim-3 transition-colors duration-150 hover:text-dim focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange sm:left-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Replay strike
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* Brief sky flash behind everything when the bolt lands. */
function SkyBackdrop({ run, reduce }: { run: number; reduce: boolean }) {
  return (
    <motion.div
      key={`flash-${run}`}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[#EFE9DE]"
      initial={{ opacity: 0 }}
      animate={reduce ? { opacity: 0 } : { opacity: [0, 0.09, 0.02, 0.06, 0] }}
      transition={{ duration: 0.6, delay: T.flash, times: [0, 0.15, 0.35, 0.5, 1] }}
    />
  )
}

function Callout({
  x,
  y,
  children,
  align = "left",
  delay,
  reduce,
}: {
  x: number
  y: number
  children: React.ReactNode
  align?: "left" | "right"
  delay: number
  reduce: boolean
}) {
  return (
    <motion.span
      initial={reduce ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay }}
      className={`pointer-events-none absolute hidden whitespace-nowrap text-[12px] leading-4 text-dim-2 sm:block ${
        align === "right" ? "-translate-x-full text-right" : ""
      }`}
      style={{ left: `${(x / 600) * 100}%`, top: `${y}%` }}
    >
      {children}
    </motion.span>
  )
}

function SkyScene({ reduce }: { reduce: boolean }) {
  const H = 640
  const OFF = 120 // the scene sits low so the bolt can fall from the top of the hero
  const bolt = "M380 0 L402 60 L388 72 L424 150 L410 160 L446 236 L434 244 L458 300 L450 306 L470 342"
  const branch1 = "M402 60 L360 110 L352 140"
  const branch2 = "M424 150 L470 190 L480 222"
  const conductor = `M470 330 L${X_COND} 330 L${X_COND} ${H - OFF}`
  const draw = (delay: number, duration: number) =>
    reduce
      ? { initial: { pathLength: 1, opacity: 1 }, animate: { pathLength: 1, opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 1 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { pathLength: { duration, ease: "linear" as const, delay } },
        }

  return (
    <div className="relative">
      <svg viewBox={`0 0 600 ${H}`} className="block h-auto w-full" role="img" aria-labelledby="sky-t">
        <title id="sky-t">
          A lightning strike lands on a Stormflash air terminal on a factory roof and is carried down the
          building by a copper down conductor
        </title>

        <g transform={`translate(0 ${OFF})`}>
        {/* distant skyline */}
        <g fill="#171513">
          <rect x="0" y="420" width="70" height="100" />
          <rect x="74" y="390" width="46" height="130" />
          <rect x="124" y="440" width="80" height="80" />
          <rect x="208" y="404" width="34" height="116" />
          <rect x="560" y="430" width="40" height="90" />
        </g>

        {/* stack */}
        <rect x="248" y="256" width="24" height="264" fill="#1C1A18" stroke="#EFE9DE" strokeOpacity="0.1" />
        <rect x="244" y="250" width="32" height="8" fill="#262421" />

        {/* plant building */}
        <rect x="290" y="330" width="250" height="190" fill="#1C1A18" stroke="#EFE9DE" strokeOpacity="0.12" />
        <path d="M290 330 L330 304 L330 330 L370 304 L370 330 L410 304 L410 330" fill="#1C1A18" stroke="#EFE9DE" strokeOpacity="0.12" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={310 + i * 44} y="372" width="22" height="14" fill={i === 1 || i === 3 ? "#3a2a1c" : "#262421"} />
            <rect x={310 + i * 44} y="420" width="22" height="14" fill={i === 2 ? "#3a2a1c" : "#262421"} />
          </g>
        ))}
        <rect x="396" y="470" width="44" height="50" fill="#262421" />

        {/* mast + ESE terminal */}
        <line x1="470" y1="330" x2="470" y2="250" stroke="#8A847A" strokeWidth="3" />
        <line x1="470" y1="250" x2="470" y2="222" stroke="#AAA398" strokeWidth="2" />
        <circle cx="470" cy="250" r="6.5" fill="#AAA398" />
        {[-1, 1].map((s) => (
          <line key={s} x1="470" y1="250" x2={470 + s * 12} y2="242" stroke="#AAA398" strokeWidth="1.5" />
        ))}

        {/* down conductor — dim copper at rest, lit copper on strike */}
        <path d={conductor} fill="none" stroke={COPPER_DIM} strokeWidth="2.5" />
        <motion.path d={conductor} fill="none" stroke={COPPER} strokeWidth="2.5" {...draw(T.conductorSky, 0.5)} />

        </g>

        {/* bolt */}
        <motion.g
          initial={reduce ? { opacity: 0.35 } : { opacity: 1 }}
          animate={reduce ? { opacity: 0.35 } : { opacity: [1, 1, 0.35] }}
          transition={{ duration: 1.2, delay: T.bolt, times: [0, 0.4, 1] }}
        >
          <motion.path d={bolt} fill="none" stroke="#FFF6E8" strokeWidth="2.5" strokeLinejoin="round" {...draw(T.bolt, 0.16)} />
          <motion.path d={branch1} fill="none" stroke="#FFF6E8" strokeWidth="1.2" opacity="0.6" {...draw(T.bolt + 0.04, 0.1)} />
          <motion.path d={branch2} fill="none" stroke="#FFF6E8" strokeWidth="1.2" opacity="0.6" {...draw(T.bolt + 0.08, 0.1)} />
        </motion.g>
      </svg>

      <Callout x={490} y={56} delay={T.labels} reduce={reduce}>
        Stormflash ESE terminal
      </Callout>
      <Callout x={548} y={82} delay={T.labels + 0.06} reduce={reduce}>
        Down conductor
      </Callout>
    </div>
  )
}

function SoilScene({ reduce }: { reduce: boolean }) {
  const H = 280
  const cond = `M${X_COND} 0 L${X_COND} 18`
  const rings = [
    { rx: 70, ry: 80 },
    { rx: 150, ry: 150 },
    { rx: 240, ry: 220 },
  ]
  return (
    <div className="relative">
      <svg viewBox={`0 0 600 ${H}`} className="block h-auto w-full" role="img" aria-labelledby="soil-t">
        <title id="soil-t">
          Below ground the conductor connects to an Ash gel earthing electrode set in backfill compound, and the
          fault current spreads out into the soil
        </title>
        <defs>
          <clipPath id="soil-clip">
            <rect x="0" y="0" width="600" height={H} />
          </clipPath>
        </defs>

        {/* strata */}
        <g stroke="#EFE9DE" strokeOpacity="0.06" fill="none">
          <path d="M0 80 C 120 70, 240 92, 360 82 S 560 74, 600 84" />
          <path d="M0 170 C 140 160, 260 182, 380 170 S 560 164, 600 174" />
        </g>

        {/* dissipation rings */}
        <g clipPath="url(#soil-clip)">
          {rings.map((r, i) => (
            <motion.ellipse
              key={i}
              cx={X_COND}
              cy={120}
              rx={r.rx}
              ry={r.ry}
              fill="none"
              stroke={COPPER}
              strokeWidth="1.25"
              style={{ transformOrigin: `${X_COND}px 120px` }}
              initial={reduce ? { opacity: 0.14, scale: 1 } : { opacity: 0, scale: 0.4 }}
              animate={reduce ? { opacity: 0.14, scale: 1 } : { opacity: [0, 0.7, 0.14], scale: [0.4, 1, 1] }}
              transition={{ duration: 1.3, ease: EASE, delay: T.rings + i * 0.16, times: [0, 0.55, 1] }}
            />
          ))}
        </g>

        {/* bore with backfill compound */}
        <rect x={X_COND - 18} y="10" width="36" height="232" rx="6" fill="#2A241D" />
        {/* chamber cover at ground level */}
        <rect x={X_COND - 24} y="0" width="48" height="10" rx="2" fill="#3A342C" />

        {/* electrode */}
        <rect x={X_COND - 6} y="14" width="12" height="214" rx="2" fill="#8E949B" />
        <motion.rect
          x={X_COND - 2}
          y="20"
          width="4"
          height="202"
          rx="2"
          fill={COPPER}
          initial={reduce ? { opacity: 1 } : { opacity: 0.25 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: T.electrode }}
        />

        {/* conductor into the pit */}
        <path d={cond} stroke={COPPER_DIM} strokeWidth="2.5" />
        <motion.path
          d={cond}
          stroke={COPPER}
          strokeWidth="2.5"
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.15, ease: "linear", delay: T.conductorSoil }}
        />
      </svg>

      <Callout x={510} y={30} align="right" delay={T.labels + 0.12} reduce={reduce}>
        Ash gel earthing electrode
      </Callout>
      <Callout x={510} y={62} align="right" delay={T.labels + 0.18} reduce={reduce}>
        Fault current spreads into the soil
      </Callout>
    </div>
  )
}
