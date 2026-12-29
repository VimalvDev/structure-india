import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand, PageHead, Reg } from "@/components/ui";
import { site } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About", description: `Structure India has made Ash earthing electrodes and lightning protection in Ghaziabad since ${site.since}.` };

const facts = [["Established", site.since], ["Founders", "Mr. Prashant Saxena and Mr. Arvind Kumar"], ["Brand", "Ash®"], ["Management systems", "ISO 9001:2015, ISO 14001:2015, ISO 45001:2018"], ["Product testing", "CPRI, Bhopal and RDSO, Lucknow"], ["Award", "Rashtriya Udyog Ratna, 2013"], ["Registrations", "MSME Udyam, NSIC, Import Export Code"]];

export default function About() {
  return (
    <PageTransition>
      <PageHead title={<>Making Ash<Reg /> in Ghaziabad since {site.since}</>} text="Structure India makes earthing electrodes, backfill compound and lightning arresters at its works in Pandav Nagar, Ghaziabad, and installs them with its own team." crumb={[["About"]]} art="bag" artClass="!w-[25rem]" />
      <section className="wrap section grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div><h2>Why we make the electrode this way</h2>
          <div className="mt-6 max-w-[62ch] space-y-4 text-muted"><p>An ordinary earthing pipe sits in salt and charcoal. It passes its first test, then the salt eats the metal, the rain washes the salt away, and the pit is dug up again in three or four years.</p><p>The Ash electrode is a pipe inside a pipe with gel compound in between, so the part that carries the current never touches the soil. Around it goes a mineral compound that holds water and does not dissolve. So the pit needs no salt and no yearly watering.</p><p>The range has grown from electrodes to copper bonded rods, Ash Stormflash ESE arresters, flash counters, clamps, pit covers and exothermic welding material.</p></div>
        </div>
        <div className="bg-mist"><Image src="/img/products/electrode.webp" alt="Ash chemical earthing electrodes in G.I. and copper" width={1000} height={1000} sizes="(min-width:1024px) 45vw, 100vw" className="w-full" /></div>
      </section>
      <section className="bg-storm text-white"><div className="wrap grid gap-x-20 gap-y-10 py-16 lg:grid-cols-2 lg:py-20"><div><h2 className="text-h3">Vision</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug">An earth pit should be dug once. We want every site we supply to stop digging up its pits every three or four years.</p></div><div><h2 className="text-h3">Mission</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug">Make the electrode, compound and arrester at our own works in Ghaziabad, send them with their test certificates, and measure every pit we install before we hand it over.</p></div></div></section>
      <section className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div><h2>Company details</h2><table className="spec mt-7"><tbody>{facts.map(([k, v]) => <tr key={k}><th scope="row" className="w-[36%]">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        <div><h2>Where to find us</h2><div className="mt-7 grid gap-8 sm:grid-cols-2">{([["Corporate office", site.corporateOffice], ["Works", site.works]] as const).map(([k, v]) => <div key={k} className="border-t border-line pt-4"><h3>{k}</h3><address className="mt-2 not-italic text-muted">{v.map((l) => <span key={l} className="block">{l}</span>)}</address></div>)}</div></div>
      </section>
      <ContactBand title="Talk to the people who make it" text="Call Monday to Saturday, 10:00 am to 6:00 pm, or send your item list." />
    </PageTransition>
  );
}
