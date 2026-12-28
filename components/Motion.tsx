"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { base } from "@/lib/motion";

/** Site-wide Framer Motion settings: one easing, and no movement for visitors who ask for less. */
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={base}>{children}</MotionConfig>;
}
