"use client"

import Image, { type ImageProps } from "next/image"
import { motion } from "framer-motion"
import { EASE, IN_VIEW } from "@/lib/motion"

/**
 * A `fill` image that settles from a slight zoom as it enters view.
 * The parent must be positioned and clip overflow (relative + overflow-hidden).
 */
export default function RevealImage({ alt, className = "", ...props }: Omit<ImageProps, "fill">) {
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0, scale: 1.06 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={IN_VIEW}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <Image fill alt={alt} className={className} {...props} />
    </motion.div>
  )
}
