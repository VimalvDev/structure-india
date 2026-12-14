"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import { faqs } from "@/lib/data/faq"
import { EASE } from "@/lib/motion"

export default function FaqList({ items = faqs }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = React.useState<number | null>(0)
  const id = React.useId()
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left text-lg font-medium leading-snug text-ink transition-colors hover:text-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange"
              >
                {f.q}
                <Plus
                  strokeWidth={1.5}
                  className={`mt-1 h-5 w-5 shrink-0 text-ink-faint transition-transform duration-200 ${isOpen ? "rotate-45 text-ink" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <p className="max-w-3xl pb-6 pr-10 text-base leading-[1.65] text-ink-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
