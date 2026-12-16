import type { Metadata } from "next"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import ContactForm from "@/components/forms/contact-form"
import PageHeader from "@/components/shared/page-header"
import MobilePair from "@/components/shared/mobile-pair"
import { site, requestableDocs } from "@/lib/site"
import { services } from "@/lib/data/services"

export const metadata: Metadata = {
  title: "Contact Us — Request a Quote",
  description:
    "Contact Structure India for quotations, site surveys, datasheets and AMC. Office in Vaishali, Ghaziabad. Phone +91 120 424 0615.",
}

// Values must match INQUIRY_OPTIONS in components/forms/contact-form.tsx
const typeMap: Record<string, string> = {
  quote: "Request a Quotation",
  datasheet: "Datasheet / Certificate Request",
  datasheets: "Datasheet / Certificate Request",
  document: "Datasheet / Certificate Request",
  certificates: "Datasheet / Certificate Request",
  amc: "AMC & Service Request",
  tender: "New Project / Tender Enquiry",
}

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const sp = await searchParams
  // `inquiry` is accepted as an alias of `type` (the /clients tender desk links with ?inquiry=tender)
  const type = typeof sp.type === "string" ? sp.type : typeof sp.inquiry === "string" ? sp.inquiry : ""
  const product = typeof sp.product === "string" ? sp.product.slice(0, 120) : ""
  // Only a known service id is used, so the query string can never inject its own subject text
  const service = typeof sp.service === "string" ? services.find((s) => s.id === sp.service) : undefined
  // Same rule for ?doc=: only a known slug maps to a subject line
  const doc = typeof sp.doc === "string" ? requestableDocs.find((c) => c.doc === sp.doc) : undefined
  const defaultInquiry = typeMap[type] ?? (doc ? typeMap.certificates : service?.inquiry) ?? ""
  const defaultTitle = doc
    ? `Document Request: ${doc.docLabel}`
    : product
    ? `${defaultInquiry === "Datasheet / Certificate Request" ? "Document request" : "Quotation"} — ${product}`
    : service
      ? `${service.title} — enquiry`
      : type === "tender"
        ? "Tender credentials & past-supply references"
        : ""

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact" }]}
        eyebrow="Engineering desk · Response within 1 business day"
        title="Project & quotation inquiries."
        intro="Submit your site parameters, tender BOQ, datasheet requests, or AMC requirements. Our engineering desk responds with technical recommendations and formal quotations within one business day."
      />

      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <ContactForm defaultInquiry={defaultInquiry} defaultTitle={defaultTitle} />
            <p className="mt-4 text-sm text-ink-muted">
              For faster technical sizing, include project location, soil resistivity (if measured), equipment load,
              and target earth resistance.
            </p>
          </div>

          <aside className="self-start border-t border-black/10">
            <Block icon={<Phone className="h-[18px] w-[18px]" strokeWidth={1.5} />} title="Call">
              <p className="text-[15px] text-ink">
                <span className="inline-block w-16 text-ink-muted">Office</span>
                <a href={site.phones[0].href} className="tabular-nums hover:text-ash-orange-deep">{site.phones[0].display}</a>
              </p>
              <p className="text-[15px] text-ink">
                <span className="inline-block w-16 text-ink-muted">Mobile</span>
                <MobilePair linkClassName="hover:text-ash-orange-deep" />
              </p>
            </Block>
            <Block icon={<Mail className="h-[18px] w-[18px]" strokeWidth={1.5} />} title="Email">
              <a href={`mailto:${site.email}`} className="break-all text-[15px] text-ink hover:text-ash-orange-deep">
                {site.email}
              </a>
            </Block>
            <Block icon={<MapPin className="h-[18px] w-[18px]" strokeWidth={1.5} />} title="Corporate office · Vaishali">
              <address className="not-italic text-[15px] leading-relaxed text-ink">
                {site.address.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-3 text-sm"
              >
                Open in Google Maps
              </a>
            </Block>
            <Block icon={<MapPin className="h-[18px] w-[18px]" strokeWidth={1.5} />} title="Manufacturing works">
              <address className="not-italic text-[15px] leading-relaxed text-ink">
                {site.address.works.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            </Block>
            <Block icon={<Clock className="h-[18px] w-[18px]" strokeWidth={1.5} />} title="Office hours">
              <p className="text-[15px] text-ink">{site.hours}</p>
            </Block>
          </aside>
        </div>
      </section>
    </>
  )
}

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[28px_1fr] gap-3 border-b border-black/10 py-6">
      <span className="mt-0.5 text-ink-faint" aria-hidden="true">{icon}</span>
      <div>
        <h2 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">{title}</h2>
        {children}
      </div>
    </div>
  )
}
