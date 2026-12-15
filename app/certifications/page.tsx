import Link from "next/link"
import type { Metadata } from "next"
import { FileText } from "lucide-react"
import { credentials } from "@/lib/site"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Certifications & Test Reports",
  description:
    "ISO 9001:2015 certification, CPRI and RDSO test reports, NF C 17-102 ESE certification, MSME (Udyam) and NSIC registration for Structure India / Ash.",
}

const standards = [
  ["IS 3043", "Code of practice for earthing (BIS)"],
  ["IEC 60364", "Low-voltage electrical installations"],
  ["NF C 17-102 (2011)", "Early streamer emission lightning protection"],
  ["UNE 21186:2011", "Lightning protection with ESE air terminals"],
  ["UL 467", "Grounding and bonding equipment"],
]

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Certifications" }]}
        eyebrow="Quality and compliance"
        title="Certifications, registrations and test reports"
        intro="Copies of every document below are available for vendor registration, tender submission and consultant approval."
      />

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <Stagger as="ul" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {credentials.map((c) => (
              <StaggerItem as="li" key={c.code} lift className="flex flex-col rounded-2xl bg-surface p-6 transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-sm text-si-green">
                    <span className="h-1.5 w-1.5 rounded-full bg-si-green" aria-hidden="true" />
                    {c.kind}
                  </span>
                  <FileText className="h-[18px] w-[18px] text-ink-faint" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h2 className="mt-8 text-[28px] leading-tight text-ink">{c.code}</h2>
                <p className="mt-1 text-[15px] font-medium text-ink-muted">{c.title}</p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-muted">{c.body}</p>
                {/* TODO: replace with a direct PDF link once scanned copies are added to /public/certificates */}
                <Link
                  href={`/contact?type=document&product=${encodeURIComponent(c.code)}`}
                  className="link-arrow mt-6 self-start text-sm"
                >
                  Request a copy
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <h2 className="text-[28px] leading-tight text-ink">Standards our products are made to</h2>
          </Reveal>
          <Stagger as="ul" className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {standards.map(([k, v]) => (
              <StaggerItem as="li" key={k} className="border-t border-line-strong py-4">
                <span className="block text-[15px] font-medium text-ink">{k}</span>
                <span className="text-[15px] text-ink-muted">{v}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Registering us"
        titleMuted="as a vendor?"
        body="Specify the documents your procurement or tender committee requires. Our desk issues the complete, audit-ready set within one business day."
      />
    </>
  )
}
