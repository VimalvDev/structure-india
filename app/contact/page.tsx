import { Clock, Factory, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/ui";
import { phones, site } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/contact" }, title: "Contact", description: "Ask Structure India, Ghaziabad for a price, a datasheet or a site visit." };

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const datasheet = (await searchParams).type === "datasheet";
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Structure India, Cloud 9 Corporate Tower, Sector 1, Vaishali, Ghaziabad")}`;
  return (
    <PageTransition>
      <PageHead title={datasheet ? "Ask for a datasheet" : "Ask for a price"} text="Send the item names and quantities, a BOQ, or the site details. We usually reply within one business day." crumb={[["Contact"]]} art="4waycast" artClass="!w-[19rem]" />
      <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <EnquiryForm />
        <div className="h-fit">
        <p className="mb-6 text-muted">Not sure what you need? <Link href="/talk-to-our-engineers" className="link">Talk to our engineers</Link></p>
        <dl className="border-t border-line [&>div]:grid [&>div]:grid-cols-[2.5rem_1fr] [&>div]:border-b [&>div]:border-line [&>div]:py-5 [&_dd]:col-start-2 [&_dd]:mt-1 [&_dd]:text-muted [&_dt]:col-start-2 [&_dt]:font-semibold [&_svg]:col-start-1 [&_svg]:row-start-1 [&_svg]:mt-0.5 [&_svg]:size-6 [&_svg]:text-red">
          <div><Phone aria-hidden strokeWidth={1.75} /><dt>Call</dt><dd>{phones.map((t) => <a key={t.label} className="tap block w-fit hover:underline" href={t.href}>{t.label}</a>)}</dd></div>
          <div><Mail aria-hidden strokeWidth={1.75} /><dt>Email</dt><dd><a className="tap break-all hover:underline" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><MapPin aria-hidden strokeWidth={1.75} /><dt>Corporate office</dt><dd>{site.corporateOffice.map((l) => <span key={l} className="block">{l}</span>)}<a className="link mt-2 inline-block" href={maps}>Open in Google Maps</a></dd></div>
          <div><Factory aria-hidden strokeWidth={1.75} /><dt>Works</dt><dd>{site.works.map((l) => <span key={l} className="block">{l}</span>)}</dd></div>
          <div><Clock aria-hidden strokeWidth={1.75} /><dt>Office hours</dt><dd>{site.hours}</dd></div>
        </dl>
        </div>
      </div>
    </PageTransition>
  );
}
