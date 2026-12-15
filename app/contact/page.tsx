import type { Metadata } from "next"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import ContactForm from "@/components/forms/contact-form"
import PageHeader from "@/components/shared/page-header"
import MobilePair from "@/components/shared/mobile-pair"
import { site } from "@/lib/site"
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
  document: "Datasheet / Certificate Request",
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
  const defaultInquiry = typeMap[type] ?? service?.inquiry ?? ""
  const defaultTitle = product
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
        eyebrow="Contact"
        title="Tell us about your site"
        intro="Quotations, site surveys, datasheets, certificates or after-sales service — send the details and the right engineer will get back to you, usually within one working day."
      />

      <section className="py-14 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <ContactForm defaultInquiry={defaultInquiry} defaultTitle={defaultTitle} />
            <p className="mt-4 text-sm text-ink-muted">
              For a faster quote, include the site location, soil type if known, what’s being earthed and the
              target resistance.
            </p>
          </div>

          <aside className="self-start rounded-2xl bg-surface px-6">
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
            <Block icon={<MapPin className="h-[18px] w-[18px]" strokeWidth={1.5} />} title="Corporate office">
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
    <div className="grid grid-cols-[28px_1fr] gap-3 border-b border-line py-6 last:border-0">
      <span className="mt-0.5 text-ink-faint" aria-hidden="true">{icon}</span>
      <div>
        <h2 className="mb-2 text-sm text-ink-muted">{title}</h2>
        {children}
      </div>
    </div>
  )
}
