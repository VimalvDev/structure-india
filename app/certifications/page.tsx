import type { Metadata } from "next";
import { Button, ContactBand, PageHead } from "@/components/ui";
import { certificates, labReports, standards } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/certifications" }, title: "Certificates and test reports", description: "CPRI and RDSO test certificates, ISO 9001, 14001 and 45001, CE, RoHS, MSME and NSIC registrations and laboratory reports for Ash products." };

const groups = [
  { title: "Product tests and approvals", names: ["CPRI", "RDSO", "DMRC"] },
  { title: "Management systems and compliance", names: ["ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018", "CE", "RoHS"] },
  { title: "Registrations", names: ["MSME Udyam and ZED", "NSIC", "Import Export Code"] },
];

export default function Certifications() {
  return (
    <PageTransition>
      <PageHead title="Certificates and test reports" text="Ask for one document or the full set. They can go with your order, or before it for approval." crumb={[["Certificates"]]} art="counter"><Button href="/contact?type=datasheet" variant="ink">Ask for certificates</Button></PageHead>
      <section className="wrap section">
        <h2>Approvals, certificates and registrations</h2>
        {groups.map((g, i) => (
          <div key={g.title} className="mt-12">
            <h3 id={`cert-${i}`}>{g.title}</h3>
            {/* Phones: each row stacks into a block with its own labels (.stack in globals.css). */}
            <table aria-labelledby={`cert-${i}`} className="spec stack mt-4 table-fixed"><thead><tr><th scope="col" className="w-[18%]">Name</th><th scope="col" className="w-[26%]">Issued by or under</th><th scope="col">Covers</th><th scope="col" className="w-[22%]">Number and validity</th></tr></thead>
              <tbody>{certificates.filter((c) => g.names.includes(c.name)).map((c) => <tr key={c.name}><th scope="row">{c.name}</th><td data-label="Issued by or under">{c.kind}</td><td data-label="Covers" className="text-muted">{c.text}</td><td data-label="Number and validity">{c.ref}{c.valid && <span className="block text-muted">Valid until {c.valid}</span>}</td></tr>)}</tbody></table>
          </div>
        ))}
      </section>
      <section className="bg-mist"><div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"><div><h2>Laboratory reports</h2><p className="mt-4 text-muted">Raw material, finished products and our own site instruments are checked by outside laboratories.</p></div><dl>{labReports.map((r) => <div key={r.name} className="grid gap-x-8 gap-y-1 border-t border-[#c9ced5] py-5 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"><dt className="text-lg font-semibold sm:col-span-2">{r.name}</dt><dd className="text-muted">{r.text}</dd><dd className="font-medium">{r.lab}</dd></div>)}</dl></div></section>
      <section className="wrap section"><h2>Standards we work to</h2><ul className="mt-9 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">{standards.map((s) => <li key={s.code} className="border-t border-line py-5 sm:last:col-span-2 lg:last:col-span-1"><p className="text-xl font-semibold">{s.code}</p><p className="mt-1">{s.text}</p><p className="text-base text-muted">{s.body}</p></li>)}</ul></section>
      <ContactBand title="Need documents for vendor registration?" text="Tell us which documents your team asks for and we will send copies." cta="Ask for certificates" />
    </PageTransition>
  );
}
