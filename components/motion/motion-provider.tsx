"use client"

import { LazyMotion, MotionConfig } from "framer-motion"
import { EASE } from "@/lib/motion"

const loadFeatures = () => import("./features").then((r) => r.default)

/** `strict`: any `motion.*` import throws, so every component uses the lean `m.*`. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.55, ease: EASE }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
