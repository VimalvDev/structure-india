"use client"

import { motion } from "framer-motion"
import { EASE, IN_VIEW } from "@/lib/motion"

/** A hairline that draws itself along one axis when it scrolls into view. Decorative only. */
export default function DrawLine({
  axis = "x",
  className = "",
  duration = 1.2,
}: {
  axis?: "x" | "y"
  className?: string
  duration?: number
}) {
  const scale = axis === "x" ? "scaleX" : "scaleY"
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      style={{ transformOrigin: axis === "x" ? "left center" : "center top" }}
      initial={{ [scale]: 0 }}
      whileInView={{ [scale]: 1 }}
      viewport={IN_VIEW}
      transition={{ duration, ease: EASE }}
    />
  )
}
