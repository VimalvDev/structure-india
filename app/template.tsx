"use client"

import { usePathname } from "next/navigation"
import { m } from "framer-motion"
import { EASE } from "@/lib/motion"

/** Route entry: a quick fade and 10px glide. No exit animation, so links respond immediately. */
export default function Template({ children }: { children: React.ReactNode }) {
  // The root template only remounts when the first segment changes; the key covers /products → /products/[slug].
  const pathname = usePathname()
  return (
    <m.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      {children}
    </m.div>
  )
}
