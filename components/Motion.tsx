"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Site-wide Framer Motion settings: one easing, and no movement for visitors who ask for less. */
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.28, ease: [0.3, 0.7, 0.2, 1] }}>{children}</MotionConfig>;
}
