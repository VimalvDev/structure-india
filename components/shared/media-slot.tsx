import Image from "next/image"
import type { Media } from "@/lib/data/media"

/** Fills its positioned parent with a photo, or a tonal placeholder until the photo exists. */
export default function MediaSlot({
  media,
  sizes,
  className = "",
  eager = false,
}: {
  media: Media
  sizes: string
  className?: string
  /** Above-the-fold LCP image: load immediately at high priority (Next 16 replaced `priority`) */
  eager?: boolean
}) {
  if (media.ready) {
    return <Image src={media.src} alt={media.alt} fill sizes={sizes} loading={eager ? "eager" : undefined} fetchPriority={eager ? "high" : undefined} className={`object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={media.alt}
      className="absolute inset-0 bg-[#1C1C1C] bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.025)_0_1px,transparent_1px_14px),radial-gradient(120%_80%_at_30%_20%,#2A2A2A,#141414)]"
    >
      {/* Truncates inside the card padding so a long file name never runs past a narrow slot */}
      <span className="absolute inset-x-4 top-4 truncate font-mono text-[11px] text-white/30">{media.src.split("/").pop()}</span>
    </div>
  )
}
