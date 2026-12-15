import Image from "next/image"
import type { Client } from "@/lib/site"

/**
 * A client mark for light surfaces, contain-fit in its parent (the parent sets the stage size).
 * The logo files are light artwork made for dark backgrounds, so they are inverted to read on white, and
 * multiply-blended so any white left in a file (or a future logo on a white background) melts into the surface.
 * Opacity lives on the image itself: opacity on a wrapper would isolate it and stop the blend reaching the card.
 */
export default function ClientLogo({
  client,
  sizes,
  align = "left",
  className = "opacity-75 group-hover:opacity-100 group-hover:grayscale-0",
}: {
  client: Client
  sizes: string
  align?: "left" | "center"
  /** Tone and hover classes for the image */
  className?: string
}) {
  return (
    <span className="relative block h-full w-full">
      <Image
        src={client.logo}
        alt={client.name}
        title={client.name}
        fill
        sizes={sizes}
        className={`object-contain mix-blend-multiply grayscale invert transition-[opacity,filter] duration-200 ${
          align === "center" ? "object-center" : "object-left"
        } ${className}`}
      />
    </span>
  )
}
