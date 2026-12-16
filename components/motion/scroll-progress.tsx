"use client"

import { m, useScroll } from "framer-motion"

/** Thin copper reading-progress bar pinned under the sticky header. Tied 1:1 to scroll: no spring. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left bg-ash-orange lg:top-[72px]"
    />
  )
}
