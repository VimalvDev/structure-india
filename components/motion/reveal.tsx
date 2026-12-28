"use client"

import * as React from "react"
import { m, type HTMLMotionProps, type Variants } from "framer-motion"
import { IN_VIEW, REVEAL, RISE } from "@/lib/motion"

/** One entrance per block: a short fade and rise, played once when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  ...rest
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  as?: "div" | "section" | "li" | "ol" | "ul"
} & Omit<HTMLMotionProps<"div">, "children">) {
  const Comp = m[as] as typeof m.div
  return (
    <Comp
      initial={{ opacity: 0, y: RISE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={IN_VIEW}
      transition={{ ...REVEAL, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: RISE },
  show: { opacity: 1, y: 0, transition: REVEAL },
}

/** Card grids and 4-up columns only. Rows of a ledger or table share one <Reveal>. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: "div" | "ul" | "ol" | "dl"
}) {
  const Comp = m[as] as typeof m.div
  return (
    <Comp variants={groupVariants} initial="hidden" whileInView="show" viewport={IN_VIEW} className={className}>
      {children}
    </Comp>
  )
}

/** A child of <Stagger>. */
export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: "div" | "li"
}) {
  const Comp = m[as] as typeof m.div
  return (
    <Comp variants={itemVariants} className={className}>
      {children}
    </Comp>
  )
}
