"use client"

import * as React from "react"
import { AnimatePresence, m } from "framer-motion"
import { clients, type ClientSector } from "@/lib/site"
import ClientLogo from "@/components/shared/client-logo"
import { EASE } from "@/lib/motion"

const FILTERS = ["All", "Power & Energy", "Defence & Railways", "Telecom & IT", "Banking & Industry"] as const
type Filter = (typeof FILTERS)[number]

// Typed as a Record over every client sector, so adding a sector without a filter group fails the build.
const GROUP: Record<ClientSector, Exclude<Filter, "All">> = {
  "Power & Substations": "Power & Energy",
  "Oil, Gas & Chemicals": "Power & Energy",
  Defence: "Defence & Railways",
  Railways: "Defence & Railways",
  "Telecom Towers": "Telecom & IT",
  "Data Centres & IT": "Telecom & IT",
  Banking: "Banking & Industry",
  "Factories & Commercial": "Banking & Industry",
}

// Tall or circular marks; everything else is a wide wordmark.
const CRESTS = new Set(["Indian Railways", "Indian Army", "Indian Air Force", "GAIL", "BHEL", "Tata", "BSNL", "Vodafone", "Asian Paints"])

/**
 * Sector filter pills + an open logo wall (no tiles). Filtering animates logos in and out.
 * Renders as siblings for a 12-column parent grid: pills take 6 columns, the tile grid spans the full width.
 */
export default function ClientRoster() {
  const [filter, setFilter] = React.useState<Filter>("All")
  const shown = filter === "All" ? clients : clients.filter((c) => GROUP[c.sector] === filter)

  return (
    <>
      <div
        role="group"
        aria-label="Filter by sector"
        className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:col-span-6 lg:justify-end lg:self-end"
      >
        {FILTERS.map((f) => {
          const on = f === filter
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange focus-visible:ring-offset-2 ${
                on ? "text-white" : "bg-[#F3F2EE] text-black/70 hover:bg-[#EAE8E2] hover:text-black"
              }`}
            >
              {on && (
                <m.span
                  layoutId="client-filter-pill"
                  className="absolute inset-0 rounded-full bg-night"
                  transition={{ duration: 0.3, ease: EASE }}
                  aria-hidden="true"
                />
              )}
              <span className="relative">{f}</span>
            </button>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "organisation" : "organisations"}
      </p>

      <ul className="col-span-full mt-10 grid grid-cols-2 gap-x-10 gap-y-12 py-10 sm:grid-cols-3 md:grid-cols-5 lg:mt-12 lg:gap-x-14 lg:gap-y-14">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((c) => (
            <m.li
              key={c.name}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="flex h-16 items-center justify-center"
            >
              {/* Crests get a taller box than wordmarks so all marks carry similar visual weight */}
              <div className={`w-full max-w-[140px] ${CRESTS.has(c.name) ? "h-13 md:h-14" : "h-10 md:h-11"}`}>
                <ClientLogo
                  client={c}
                  align="center"
                  sizes="140px"
                  className="opacity-75 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  )
}
