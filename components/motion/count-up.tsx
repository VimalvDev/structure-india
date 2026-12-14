"use client"

import * as React from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"
import { EASE } from "@/lib/motion"

/**
 * Counts from 0 to `value` once when scrolled into view.
 * Server-renders the final number, so it reads correctly without JS and for crawlers.
 */
export default function CountUp({
  value,
  duration = 1.2,
  suffix = "",
  className,
}: {
  value: number
  duration?: number
  suffix?: string
  className?: string
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()

  React.useEffect(() => {
    const node = ref.current
    if (!node || !inView || reduce) return
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v).toLocaleString("en-IN")}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduce, value, duration, suffix])

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  )
}
