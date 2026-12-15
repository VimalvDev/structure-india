import Link from "next/link"
import { ArrowUpRight, Phone } from "lucide-react"
import MobilePair from "@/components/shared/mobile-pair"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

/**
 * Top of the dark page-end canvas. Must be the last element on the page: the footer then continues it
 * without a gap or its own curved top (see `.cta-band` / `.site-footer` in app/globals.css).
 */
export default function CtaBand({
  eyebrow = "Start a Project",
  title = "Planning an earthing or",
  titleMuted = "lightning protection project?",
  body = "Share your site location, soil conditions, or tender BOQ. Our engineering team responds with a recommended system architecture, pit estimate, and formal quotation—typically within one business day.",
  action = { label: "Request a quote", href: "/contact?type=quote" },
}: {
  eyebrow?: string
  title?: string
  /** Second half of the headline, shown in grey */
  titleMuted?: string
  body?: string
  /** Primary button */
  action?: { label: string; href: string }
}) {
  return (
    <section className="cta-band mt-16 overflow-hidden rounded-t-[28px] bg-night bg-[radial-gradient(60%_80%_at_80%_20%,rgba(234,108,28,0.14),transparent_70%)] text-white md:mt-24 md:rounded-t-[44px]">
      <Reveal className="container-hero grid grid-cols-1 gap-10 pb-14 pt-16 md:pb-20 md:pt-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Label dark>{eyebrow}</Label>
          <h2 className="mt-5 text-3xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            {title} {titleMuted && <span className="text-dim-3">{titleMuted}</span>}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="max-w-md text-[15px] leading-relaxed text-white/70">{body}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={action.href} className="btn btn-primary">
              {action.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/15">
              <Phone className="h-4 w-4 shrink-0 text-white/60" strokeWidth={1.5} aria-hidden="true" />
              <MobilePair linkClassName="rounded-sm hover:text-ash-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange" />
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
