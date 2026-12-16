"use client"

import { m } from "framer-motion"
import { EASE } from "@/lib/motion"

/** Route transition: each page fades and rises 8px on navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <m.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      {children}
    </m.div>
  )
}
