"use client"

import { motion, useScroll, useSpring } from "framer-motion"

/** Thin copper reading-progress bar pinned under the sticky header. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left bg-ash-orange lg:top-[72px]"
    />
  )
}
