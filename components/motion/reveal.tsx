"use client"

import * as React from "react"
import { motion, type HTMLMotionProps, type Variants } from "framer-motion"
import { EASE, IN_VIEW } from "@/lib/motion"

/** One entrance per block: a short fade and rise, played once when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 12,
  className,
  as = "div",
  ...rest
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  as?: "div" | "section" | "li" | "header"
} & Omit<HTMLMotionProps<"div">, "children">) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={IN_VIEW}
      transition={{ duration: 0.5, ease: EASE, delay }}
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
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}

/** Stagger children (keep it to ~6 visible at once) when the group enters view. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: "div" | "ul" | "ol" | "dl" | "tbody"
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp variants={groupVariants} initial="hidden" whileInView="show" viewport={IN_VIEW} className={className}>
      {children}
    </Comp>
  )
}

/**
 * A child of <Stagger>. `lift` adds a small hover rise for clickable cards.
 */
export function StaggerItem({
  children,
  className,
  as = "div",
  lift = false,
}: {
  children: React.ReactNode
  className?: string
  as?: "div" | "li" | "tr"
  lift?: boolean
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      variants={itemVariants}
      whileHover={lift ? { y: -4, transition: { duration: 0.2, ease: EASE } } : undefined}
      className={className}
    >
      {children}
    </Comp>
  )
}
