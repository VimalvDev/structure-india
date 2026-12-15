import Link from "next/link"
import { Label } from "@/components/shared/earth-mark"

/**
 * Compact full-bleed dark hero for inner pages: square top, curved bottom, copper glow on the right.
 * The site header floats transparent over it, so its path must be listed in DARK_HERO_PATHS
 * (components/layout/header.tsx).
 */
export default function DarkPageHero({
  crumb,
  eyebrow,
  title,
  titleMuted,
  intro,
  aside,
  children,
}: {
  /** Current page name for the breadcrumb */
  crumb: string
  eyebrow: string
  title: string
  /** Second half of the headline, in grey */
  titleMuted: string
  intro: React.ReactNode
  /** Right side of the bottom row (pillars, metrics) */
  aside: React.ReactNode
  /** Optional extra row under the hero body, e.g. quick-jump links */
  children?: React.ReactNode
}) {
  return (
    <section aria-label="Introduction" className="pb-4 md:pb-5">
      <div className="overflow-hidden rounded-b-[28px] bg-night bg-[radial-gradient(55%_90%_at_85%_10%,rgba(234,108,28,0.14),transparent_70%)] text-white md:rounded-b-[44px]">
        <div className="container-hero pb-12 pt-28 md:pb-16 md:pt-36">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li>
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/75">{crumb}</li>
            </ol>
          </nav>
          <div className="mt-8">
            <Label dark>{eyebrow}</Label>
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[64px]">
            {title} <span className="text-dim-3">{titleMuted}</span>
          </h1>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-8">
            <div className="max-w-xl text-[17px] leading-relaxed text-white/70 lg:col-span-6">{intro}</div>
            <div className="lg:col-span-5 lg:col-start-8">{aside}</div>
          </div>

          {children}
        </div>
      </div>
    </section>
  )
}
