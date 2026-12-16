import Link from "next/link"
import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { credentials, labReports, compliancePack } from "@/lib/site"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Certifications & Test Reports",
  description:
    "ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 certification, CE and RoHS compliance, NABL-accredited partner-lab test reports, Registered MSME · ZED, NSIC and IEC registration for Structure India / Ash.",
}

const standards = [
  ["IS 3043", "Code of practice for earthing", "BIS · India"],
  ["NF C 17-102 (2011)", "Early Streamer Emission lightning protection", "AFNOR · France"],
  ["UNE 21186:2011", "Lightning protection with ESE air terminals", "UNE · Spain"],
  ["IEC 62305", "Lightning risk assessment and protection", "IEC · International"],
  ["IEC 60364", "Low-voltage electrical installations", "IEC · International"],
  ["UL 467", "Grounding and bonding equipment", "UL · USA"],
]

const checklist = [
  "ISO 9001", "ISO 14001", "ISO 45001", "CE", "RoHS", "MSME Udyam & ZED", "NSIC", "IEC (Import/Export)",
  "NABL Lab Test & Calibration Copies", "Copper, LA & Strip MTCs", "GST & PAN",
]

const docHref = (doc: string) => `/contact?inquiry=certificates&doc=${doc}`
const idx = (i: number) => String(i + 1).padStart(2, "0")

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Certifications" }]}
        eyebrow="Quality & compliance"
        title="Certifications, registrations and test reports."
        intro="Verified copies of all quality certifications, independent type-test reports, and statutory registrations are issued promptly for vendor empanelment, institutional tenders, and consultant approvals."
        aside={
          <div className="lg:text-right">
            <Link href={docHref(compliancePack.doc)} className="link-arrow">
              Request full compliance pack <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">
              All certificates &amp; reports · one request
            </p>
          </div>
        }
      />

      {/* ── Compliance ledger: hairline matrix (1px gaps over a black/10 ground draw the inner rules) ── */}
      <section className="container-site py-20 lg:py-28" aria-label="Certifications and registrations">
        <Stagger as="ul" className="grid gap-px border-y border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c, i) => (
            <StaggerItem as="li" key={c.code} className="flex min-h-[260px] flex-col justify-between bg-paper p-7 lg:p-9">
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-black/45">
                <span className="tabular-nums">{idx(i)}</span>
                <span>{c.kind}</span>
              </div>
              <div className="mt-8">
                <h2 className="text-[24px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">{c.code}</h2>
                <p className="mt-2 text-[15px] font-medium text-ink-muted">{c.title}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">{c.body}</p>
                <p className="mt-5 font-mono text-[11px] tabular-nums text-black/45">{c.meta}</p>
              </div>
              {/* TODO: replace with a direct PDF link once scanned copies are added to /public/certificates */}
              <Link href={docHref(c.doc)} className="link-arrow mt-8 self-start text-sm">
                Request document <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── Independent lab testing: hairline ledger ── */}
      <section className="container-site pb-20 lg:pb-28" aria-labelledby="lab-h">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <Label>Testing &amp; verification</Label>
            <h2 id="lab-h" className="mt-5 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px]">
              Independent lab testing &amp; material test reports.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ink-muted lg:col-span-5">
            Raw-material purity, finished product performance, and field-testing instruments are independently verified
            through NABL (ISO/IEC 17025:2017) and ISO-accredited laboratories. Batch test reports accompany project
            dispatches and tender submissions.
          </p>
        </Reveal>
        <Stagger as="ol" className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {labReports.map((r, i) => (
            <StaggerItem
              as="li"
              key={r.doc}
              className="grid grid-cols-[2.75rem_1fr] gap-y-2 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-x-8"
            >
              <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-black/45 lg:col-span-1">{idx(i)}</span>
              <h3 className="text-[17px] font-medium leading-snug text-ink lg:col-span-3">{r.code}</h3>
              <p className="col-start-2 text-[15px] leading-relaxed text-ink-muted lg:col-span-4 lg:col-start-auto">{r.body}</p>
              <span className="col-start-2 font-mono text-[11px] uppercase tracking-[0.12em] text-black/45 lg:col-span-2 lg:col-start-auto">
                {r.meta}
              </span>
              <Link href={docHref(r.doc)} className="link-arrow col-start-2 justify-self-start text-sm lg:col-span-2 lg:col-start-auto lg:justify-self-end">
                {r.cta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* ── Governing standards: matte reference band ── */}
      <section className="bg-night py-20 text-white lg:py-28">
        <div className="container-site">
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Label dark>Reference standards</Label>
              <h2 className="mt-5 text-[34px] leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[56px]">
                Manufacturing &amp; testing standards.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-white/65 lg:col-span-5">
              Ash® earthing hardware and Ash® Stormflash ESE terminals are designed, manufactured, and tested against the
              following national and international codes.
            </p>
          </Reveal>

          <Stagger as="ol" className="mt-14 divide-y divide-white/12 border-y border-white/12">
            {standards.map(([code, scope, body], i) => (
              <StaggerItem
                as="li"
                key={code}
                className="grid grid-cols-[2.75rem_1fr] gap-y-1 py-6 md:grid-cols-[2.75rem_16rem_1fr_auto] md:items-baseline md:gap-x-8"
              >
                <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-white/45">{idx(i)}</span>
                <span className="font-mono text-[15px] font-medium text-white">{code}</span>
                <span className="col-start-2 text-[15px] text-white/65 md:col-start-auto">{scope}</span>
                <span className="col-start-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/45 md:col-start-auto md:text-right">
                  {body}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Vendor documentation checklist ── */}
      <section className="container-site py-12 lg:py-14" aria-labelledby="checklist-h">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-baseline lg:gap-8">
          <h2 id="checklist-h" className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45 lg:col-span-3">
            Vendor documentation checklist
          </h2>
          <p className="text-[15px] leading-relaxed text-ink lg:col-span-9">
            {checklist.map((c, i) => (
              <span key={c}>
                {i > 0 && <>{" "}<span className="ml-1 mr-2 text-black/25" aria-hidden="true">·</span></>}
                <span className="whitespace-nowrap">{c}</span>
              </span>
            ))}
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Vendor registration desk"
        title="Registering Structure India"
        titleMuted="as a vendor?"
        body="Specify the documents your procurement or tender committee requires. Our desk issues the complete, audit-ready set within one business day."
        action={{ label: "Request compliance pack", href: docHref(compliancePack.doc) }}
      />
    </>
  )
}
