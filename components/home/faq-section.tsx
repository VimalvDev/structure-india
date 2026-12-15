import Link from "next/link"
import { faqs } from "@/lib/data/faq"
import FaqList from "@/components/shared/faq-list"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

/** The five questions buyers ask first. The full list lives on /resources#faq. */
export default function FaqSection() {
  return (
    <section className="bg-paper pb-8 lg:pb-12">
      <div className="container-site grid gap-12 border-t border-line pt-24 lg:grid-cols-12 lg:gap-8 lg:pt-32">
        <Reveal className="lg:col-span-4">
          <Label>Questions</Label>
          <h2 className="mt-5 text-[32px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px]">
            What people ask us <span className="text-ink-quiet">on site</span>
          </h2>
          <Link href="/resources#faq" className="link-arrow mt-8">
            All questions and technical resources
          </Link>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <FaqList items={faqs.slice(0, 5)} />
        </Reveal>
      </div>
    </section>
  )
}
