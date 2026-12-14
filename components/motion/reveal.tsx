"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"

export const EASE = [0.22, 1, 0.36, 1] as const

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
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.5, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}

const groupVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}

/** Stagger children (max ~6 visible at once) when the group enters view. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: "div" | "ul" | "ol" | "dl"
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      className={className}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: "div" | "li"
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp variants={itemVariants} className={className}>
      {children}
    </Comp>
  )
}
