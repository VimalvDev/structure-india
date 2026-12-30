import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand, PageHead } from "@/components/ui";
import { services } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/services" }, title: "Services", description: "Soil resistivity test, earthing design to IS 3043, pit installation, lightning protection and yearly testing, by our own team." };

const soils = [["Clay or loam", "Standard 2 to 3 m electrode pit"], ["Dry, sandy or high resistivity", "Deeper bore, several pits joined as a grid"], ["Rocky or hilly ground", "Radial trenching and a connected grid"]];
const routes = [
  { name: "Material only", who: "For contractors, integrators and site teams who do their own fitting.", rows: [["Dispatch", "From Ghaziabad, across India"], ["Documents", "Batch test certificate with the material"], ["Fitting", "Your own crew, following our installation steps"]], cta: "Choose products", href: "/products" },
  { name: "Material and installation", who: "For sites where one company should do the soil test, design, fitting and testing.", rows: [["Survey", "Four-pin soil test on site"], ["Work", "Our own team, no subcontracting"], ["Handover", "Resistance certificate for every pit"]], cta: "Ask for a price", href: "/contact" },
];

export default function Services() {
  return (
    <PageTransition>
      <PageHead title="From soil test to yearly check" text="Order the material alone, or have us survey, design, install and maintain the earthing. Take one stage or all of them." crumb={[["Services"]]} art="electrode-top" artClass="!top-5 !w-[27rem] !translate-y-0" />
      <div className="wrap section">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">{routes.map((r) => (<div key={r.name} className="border-t-4 border-red pt-6"><h2>{r.name}</h2><p className="mt-3 max-w-[48ch] text-muted">{r.who}</p><table className="spec mt-5"><tbody>{r.rows.map(([k, v]) => <tr key={k}><th scope="row" className="w-[30%]">{k}</th><td>{v}</td></tr>)}</tbody></table><p className="mt-6"><Link href={r.href} className="link">{r.cta}</Link></p></div>))}</div>
      </div>
      <div className="bg-mist">
        <div className="wrap py-6">
          {services.map((s, i) => (
            <section key={s.slug} id={s.slug} className="grid gap-x-12 gap-y-6 border-b border-[#c9ced5] py-12 last:border-0 lg:grid-cols-12">
              <h2 className="grid grid-cols-[2.6rem_1fr] lg:col-span-4"><span className="text-red">{i + 1}</span>{s.name}</h2>
              <p className="max-w-[60ch] text-muted lg:col-span-4">{s.text}</p>
              <div className="lg:col-span-4"><h4>You get</h4><ul className="mt-2">{s.gets.map((g) => <li key={g} className="border-t border-[#c9ced5] py-2.5">{g}</li>)}</ul></div>
            </section>
          ))}
        </div>
      </div>
      <section className="wrap section grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Image src="/img/pit-section.webp" alt="Section through an Ash earth pit: electrode in backfill compound, chamber and cover on top, earth strip leading out" width={1200} height={1372} sizes="(min-width:1024px) 45vw, 100vw" className="mx-auto h-auto w-full max-w-[36rem]" />
        <div><h2>What goes in the ground</h2><p className="mt-5 max-w-[56ch] text-muted">The electrode stands upright in a 6 to 8 inch bore, packed all round with backfill compound. The earth strip is bolted to its terminal inside the chamber, and the cover sits on top at ground level, straight above the electrode, so it can be opened for testing.</p>
          <h3 className="mt-9">The soil decides the layout</h3><table className="spec mt-3"><tbody>{soils.map(([k, v]) => <tr key={k}><th scope="row" className="w-[44%]">{k}</th><td className="text-muted">{v}</td></tr>)}</tbody></table><p className="mt-6"><Link href="/talk-to-our-engineers" className="link">Talk to our engineers</Link></p></div>
      </section>
      <ContactBand title="Tell us about the site" text="Send the location, soil type, connected load and the resistance your specification asks for." />
    </PageTransition>
  );
}
