import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactBand, PageHead, Reg } from "@/components/ui";
import { site } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: "About", description: `Structure India was founded in ${site.since} and makes Ash® earthing electrodes, backfill compound and lightning arresters in Ghaziabad. Company history, testing, clients and offices.` };

const timeline = [
  [site.since, "Company founded. Ash® Gel Earthing Electrode introduced."],
  [site.registered, "Registered as a firm."],
  ["2021", "10 Ash Stormflash 60 arresters supplied to BHEL."],
  ["2023", "3,800 running metres of G.I. strip supplied to HPCL."],
  ["2024", "8 Ash Stormflash 60 arresters supplied to SAIL."],
  ["2026", "15 Ash earthing sets supplied to the Ministry of Defence."],
];

const work = [
  ["Earthing", "/products#earthing", "G.I. and copper gel electrodes in 2 m and 3 m, copper bonded rods, backfill compound, clamps and pit covers."],
  ["Lightning protection", "/products#lightning", "Ash Stormflash 60 and 15, passive arresters and flash counters, with the down conductor and earth pit."],
  ["Installation", "/services#installation", "Boring the pits, laying the strip, fixing arresters on roofs and towers, cabling, conduiting and exothermic joints."],
  ["Testing and AMC", "/services#testing-amc", "Soil resistivity before the design, earth resistance after the work, and yearly checks."],
];

const checks = [
  ["Raw material", "Tensile strength and properties of incoming material are checked before it is used."],
  ["Every batch", "Batches are compared so that each one matches the last."],
  ["Before dispatch", "Finished goods are checked against the ordered specification."],
  ["CPRI, Bhopal and RDSO, Lucknow", "Short time current test and resistance of the electrode."],
  ["Other laboratories used", "Shri Ram Laboratories, New Delhi; CSIR-CMERI; NABL laboratories."],
];

const buyers = [
  ["Telecom", "BSNL, Vodafone, Idea, GTL, Nepal Telecom"],
  ["Power and heavy industry", "NTPC, BHEL, Siemens"],
  ["Oil and gas", "ONGC, HPCL"],
  ["Steel and cement", "SAIL, Star Cement, Shree Cement, Jaypee Cement"],
  ["Banks", "State Bank of India, Punjab National Bank, Bank of Baroda, Himalayan Bank"],
  ["Manufacturing", "Maruti Suzuki, Tata, ITC, Asian Paints"],
  ["Public bodies", "Indian Railways, Doordarshan, Civil Aviation Authority of Nepal"],
];

const offices: [string, readonly string[]][] = [
  ["Corporate office", site.corporateOffice],
  ["Works", site.works],
  ["Marketing office", ["CB-94, Ring Road, Naraina", "New Delhi 110028"]],
  ["Nepal", ["Structure Nepal, Bagmati Nagar", "Bauddha-6, Kathmandu"]],
  ["Branch offices and associates", ["Lucknow, Rudrapur, Roorkee, Mumbai, Bengaluru, Chennai, Hyderabad, Ahmedabad, Rajkot, Chandigarh, Jammu and Kashmir"]],
];

const facts = [["Founded", site.since], ["Registered as a firm", site.registered], ["Founders", "Mr. Prashant Saxena and Mr. Arvind Kumar"], ["Brand", "Ash®"], ["Management systems", "ISO 9001:2015, ISO 14001:2015, ISO 45001:2018"], ["Product testing", "CPRI, Bhopal and RDSO, Lucknow"], ["Registrations", "MSME Udyam, NSIC, Import Export Code, GeM seller"], ["Award", "Rashtriya Udyog Ratna"]];

/** Heading on the left, content on the right, split by a hairline. */
const split = "wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]";

/** Two-column table: the label stacks above its text on phones. */
const Rows = ({ rows }: { rows: string[][] }) => <table className="spec stack"><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row" className="sm:w-[34%]">{k}</th><td className="text-muted">{v}</td></tr>)}</tbody></table>;

export default function About() {
  return (
    <PageTransition>
      <PageHead title={<>Making Ash<Reg /> in Ghaziabad since {site.since}</>} text="Structure India makes earthing electrodes, backfill compound and lightning arresters at its works in Ghaziabad, and installs them across India." crumb={[["About"]]} art="bag" artClass="!w-[25rem]" />

      <section className={split}>
        <h2>How it started</h2>
        <div className="max-w-[62ch] space-y-4 text-lg"><p>Structure India was founded in {site.since} and brought out the Ash® Gel Earthing Electrode the same year, as a replacement for the salt and charcoal pit. The firm was registered in {site.registered}.</p><p className="text-muted">Backfill compound, copper bonded rods, lightning arresters, flash counters, clamps, pit covers and exothermic welding material were added after that, so a site can take the complete earthing and lightning system from one maker.</p></div>
      </section>

      <section className="bg-mist"><div className="wrap section">
        <h2>Timeline</h2>
        {/* Phones: a vertical line with the years down it. lg: one horizontal line across six steps. */}
        <ol className="mt-10 grid lg:grid-cols-6">{timeline.map(([y, t]) => <li key={y} className="relative border-l border-[#c9ced5] pb-8 pl-6 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-6"><span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-red lg:-top-[5px] lg:left-0" /><p className="text-h3 font-semibold tabular-nums">{y}</p><p className="mt-1 text-muted">{t}</p></li>)}</ol>
      </div></section>

      <section className="wrap section grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div><h2>Why we make the electrode this way</h2>
          <div className="mt-6 max-w-[62ch] space-y-4 text-muted"><p>An ordinary earthing pipe sits in salt and charcoal. It passes its first test, then the salt eats the metal, the rain washes the salt away, and the pit is dug up again in three or four years.</p><p>The Ash electrode is a pipe inside a pipe with gel compound in between, so the part that carries the current never touches the soil. Around it goes a mineral compound that holds water and does not dissolve. So the pit needs no salt and no yearly watering.</p><p>The range has grown from electrodes to copper bonded rods, Ash Stormflash ESE arresters, flash counters, clamps, pit covers and exothermic welding material.</p></div>
        </div>
        <div className="bg-mist"><Image src="/img/products/electrode.webp" alt="Ash chemical earthing electrodes in G.I. and copper" width={1000} height={1000} sizes="(min-width:1024px) 45vw, 100vw" className="w-full" /></div>
      </section>

      <section className="border-t border-line"><div className="wrap section">
        <h2>What we do</h2>
        <ul className="mt-9 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">{work.map(([name, href, text]) => <li key={name} className="border-t border-line"><Link href={href} className="group block py-5"><span className="flex items-center gap-2 text-xl font-semibold group-hover:text-red-dark">{name}<ArrowUpRight aria-hidden className="size-5 flex-none transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span><span className="mt-2 block text-muted">{text}</span></Link></li>)}</ul>
      </div></section>

      <section className="border-t border-line"><div className={split}>
        <h2>How the material is checked</h2>
        <div><Rows rows={checks} /><p className="mt-6"><Link href="/certifications" className="link">See certificates and test reports</Link></p></div>
      </div></section>

      <section className="border-t border-line"><div className={split}>
        <h2>Who buys from us</h2>
        <div><Rows rows={buyers} /><p className="mt-6"><Link href="/clients" className="link">See all clients</Link></p></div>
      </div></section>

      <section className="bg-mist"><div className={split}>
        <div><h2>Where we work</h2><p className="mt-5 max-w-[46ch] text-muted">We supply and install in the north, south, east and west of India. We also have customers in the UAE, Uganda and Nepal, and hold an Import Export Code.</p></div>
        <div className="grid gap-x-8 sm:grid-cols-2">{offices.map(([k, v]) => <div key={k} className="border-t border-[#c9ced5] py-5 sm:last:col-span-2"><h3 className="text-lg">{k}</h3><address className="mt-2 not-italic text-muted">{v.map((l) => <span key={l} className="block">{l}</span>)}</address></div>)}</div>
      </div></section>

      <section className="bg-storm text-white"><div className="wrap grid gap-x-20 gap-y-10 py-16 lg:grid-cols-2 lg:py-20"><div><h2 className="text-h3">Vision</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug">An earth pit should be dug once. We want every site we supply to stop digging up its pits every three or four years.</p></div><div><h2 className="text-h3">Mission</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug">Make the electrode, compound and arrester at our own works in Ghaziabad, send them with their test certificates, and measure every pit we install before we hand it over.</p></div></div></section>

      <section className={split}>
        <h2>Company details</h2>
        <Rows rows={facts} />
      </section>

      <ContactBand title="Talk to the people who make it" text="Call Monday to Saturday, 10:00 am to 6:00 pm, or send your item list." />
    </PageTransition>
  );
}
