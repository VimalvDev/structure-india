import Link from "next/link"
import { Phone } from "lucide-react"
import { site } from "@/lib/site"
import { Reveal } from "@/components/motion/reveal"
import EarthMark from "@/components/shared/earth-mark"

export default function CtaBand({
  title = "Planning an earthing or lightning protection job?",
  body = "Send the site location, soil condition and what you are protecting. We reply with a recommended system, pit count and a firm quotation, usually within one working day.",
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="bg-paper py-16 lg:py-24">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-2xl bg-night px-6 py-12 text-dim sm:px-12 sm:py-16">
          {/* ground line motif */}
          <div className="absolute inset-x-0 bottom-0 h-16 border-t border-[#8A847A]/30 soil-texture" aria-hidden="true" />
          <div className="relative grid gap-10 pb-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <EarthMark className="h-5 w-5 text-ash-orange" />
              <h2 className="mt-5 text-[32px] leading-[1.1] sm:text-[40px]">{title}</h2>
              <p className="mt-4 max-w-xl text-[17px] leading-[1.65] text-dim-2">{body}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link href="/contact?type=quote" className="btn btn-primary">
                Request a quote
              </Link>
              <a href={site.phones[1].href} className="btn btn-ghost-light">
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                {site.phones[1].display}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
