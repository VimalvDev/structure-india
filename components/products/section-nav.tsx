"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { EASE } from "@/lib/motion"

/**
 * "On this page" list for long product pages. The copper marker slides to
 * whichever section is currently in the reading zone.
 */
export default function SectionNav({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = React.useState(sections[0]?.id)

  React.useEffect(() => {
    const nodes = sections
      .map((s) => document.getElementById(s.id))
      .filter((n): n is HTMLElement => Boolean(n))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      // A band across the upper third of the viewport counts as "being read"
      { rootMargin: "-20% 0px -65% 0px" }
    )
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [sections])

  return (
    <ul className="mt-4 space-y-1 border-l border-line">
      {sections.map((s, i) => {
        const isActive = s.id === active
        return (
          <li key={s.id} className="relative">
            {isActive && (
              <motion.span
                layoutId="section-nav-marker"
                className="absolute -left-px top-0 h-full w-0.5 bg-ash-orange"
                transition={{ duration: 0.3, ease: EASE }}
                aria-hidden="true"
              />
            )}
            <a
              href={`#${s.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`flex gap-3 py-1.5 pl-4 text-[15px] transition-colors ${
                isActive ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              <span className="pt-[3px] font-mono text-[11px] tabular-nums text-black/40">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
