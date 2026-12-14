import Link from "next/link"
import SectionHeading from "@/components/shared/section-heading"
import FaqList from "@/components/shared/faq-list"
import { Reveal } from "@/components/motion/reveal"

export default function FaqSection() {
  return (
    <section className="border-t border-line bg-surface py-24 lg:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Questions" title="What people ask us on site" />
          <Reveal>
            <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
              Standards, target resistance values and installation detail are in our{" "}
              <Link href="/resources" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ash-orange">
                technical resources
              </Link>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <FaqList />
        </Reveal>
      </div>
    </section>
  )
}
