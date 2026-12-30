import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBand, PageHead, Reg } from "@/components/ui";
import { site } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/about" }, title: { absolute: "About Structure India" }, description: `Structure India, Ghaziabad. Manufacturer of Ash® earthing and lightning protection systems, and contractor for WTP, STP, ETP, RO, optical fibre, electrical and solar works. Founded in ${site.since}.` };

const areas: [name: string, text: string, range: string, href?: string][] = [
  ["Earthing and lightning protection", "Manufacture, supply and installation of Ash® gel earthing electrodes, copper bonded rods, mobile earthing kits, earth pits, backfill compound, exothermic joints and Ash Stormflash ESE lightning protection systems.", "Electrodes of 2 m and 3 m", "/products"],
  ["Water and waste water treatment", "Design, manufacture, installation and commissioning of water treatment plants (WTP), sewage treatment plants (STP) and effluent treatment plants (ETP), with softeners, DM plants and iron removal plants.", "5 KLD to 500 KLD"],
  ["Drinking water systems", "RO plants, RO and UV water purifiers, water coolers with built-in purification, and water vending machines for offices, hospitals, institutes, railway stations and bus terminals.", "RO from 50 to 10,000 litres per hour"],
  ["Optical fibre cable works", "Laying of overhead and underground optical fibre cable by open trench and horizontal directional drilling (HDD), and maintenance of laid routes.", "Overhead and underground"],
  ["Electrical works", "Installation, erection and maintenance of LT and HT lines, transformers and poles, with cabling, conduiting and electrical work for telecom towers and shelters.", "LT and HT"],
  ["Solar power plants", "Installation and commissioning of on-grid and off-grid solar power plants.", "Up to 500 kW"],
  ["Cooling towers", "Manufacture, installation and commissioning of FRP cooling towers in bottle and square shapes.", "10 TR to 500 TR"],
  ["Annual maintenance contracts", "Scheduled maintenance and breakdown support for earthing systems, water treatment plants, RO systems and water coolers.", "Yearly contract"],
];

const quality = [
  ["Raw material", "Tensile strength and material properties"],
  ["Production", "Consistency across batches"],
  ["Final inspection", "Compliance with the technical specification"],
  ["Independent testing", "CPRI, Bhopal; RDSO, Lucknow; CSIR-CMERI; Shri Ram Laboratories, New Delhi; NABL accredited laboratories"],
  ["Management systems", "ISO 9001:2015, ISO 14001:2015, ISO 45001:2018"],
];

const clients = [
  ["Railways and metro", "Indian Railways, Delhi Metro Rail Corporation, Dedicated Freight Corridor, Alstom"],
  ["Power", "NTPC, BHEL, UPPCL, BSES, Siemens"],
  ["Oil and gas", "ONGC, Indian Oil, HPCL"],
  ["Telecom and IT", "BSNL, Airtel, Vodafone, Idea, Tata Teleservices, GTL, Sify, Nepal Telecom"],
  ["Steel and cement", "SAIL, Star Cement, Shree Cement, Maihar Cement, Jaypee"],
  ["Banking", "State Bank of India, Punjab National Bank, Bank of Baroda, Punjab & Sind Bank"],
  ["Industry", "Tata Projects, Maruti Suzuki, ITC, Asian Paints"],
  ["Media", "Prasar Bharati, NDTV, Dainik Jagran"],
  ["Government and civic bodies", "Ministry of Defence, NBCC, UP Jal Nigam, Nagar Nigam Ghaziabad, UPSRTC, Civil Aviation Authority of Nepal"],
];

const offices: [string, readonly string[]][] = [
  ["Corporate office", site.corporateOffice],
  ["Works", site.works],
  ["Marketing office", ["CB-94, Ring Road, Naraina", "New Delhi 110028"]],
  ["Nepal", ["Structure Nepal, Bagmati Nagar", "Bauddha-6, Kathmandu"]],
  ["Branch offices and associates", ["Lucknow, Rudrapur, Roorkee, Mumbai, Bengaluru, Chennai, Hyderabad, Ahmedabad, Rajkot, Chandigarh, Jammu and Kashmir"]],
];

const facts = [["Company name", "Structure India"], ["Constitution", "Partnership firm"], ["Nature of business", "Manufacturer, supplier, works contractor and service provider"], ["Founded", site.since], ["Registered", site.registered], ["Partners", "Mr. Prashant Saxena and Mr. Arvind Kumar"], ["Brand", "Ash®"], ["Registrations", "MSME Udyam, NSIC, Import Export Code, GeM seller"], ["Award", "Rashtriya Udyog Ratna"]];

/** Heading on the left, content on the right. */
const split = "wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]";

/** Two-column table: the label stacks above its text on phones. */
const Rows = ({ rows }: { rows: string[][] }) => <table className="spec stack"><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row" className="sm:w-[34%]">{k}</th><td className="text-muted">{v}</td></tr>)}</tbody></table>;

export default function About() {
  return (
    <PageTransition>
      <PageHead title="About Structure India" text="Structure India is an engineering and manufacturing company based in Ghaziabad, Uttar Pradesh. We manufacture Ash® earthing and lightning protection systems, and carry out water treatment, optical fibre, electrical and solar works across India." crumb={[["About"]]} art="bag" artClass="!w-[25rem]" />

      {/* Section padding on this page is a third less on desktop (6rem to 4rem). */}
      <div className="lg:[--section:4rem]">
        <section className={split}>
          <h2>Company overview</h2>
          <div className="max-w-[62ch] space-y-4 text-lg"><p>Founded in {site.since} and registered as a partnership firm in 2005, Structure India began with water and waste water treatment plants and cooling towers. The Ash® Gel Earthing Electrode was introduced in the same period. The company has since added lightning protection, electrical and telecom tower works, optical fibre cable laying and solar power plants.</p><p className="text-muted">Our scope covers drawing and design, manufacture, supply, installation, commissioning and annual maintenance. We work with government departments, public sector undertakings and private industry, both as a manufacturer and as a works contractor.</p></div>
        </section>

        <section className="border-t border-line"><div className="wrap section">
          <h2>Business areas</h2>
          <p className="mt-5 max-w-[68ch] text-muted">Structure India is registered with the National Small Industries Corporation (NSIC) for 12 items under the Single Point Registration Scheme, six in manufacturing and six in services. Our work covers the following areas.</p>
          {/* md: area, description, range in three columns. Phones: the three stack. */}
          <ul className="mt-8 border-b border-line">{areas.map(([name, text, range, href]) => <li key={name} className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]"><h3 className="text-lg">{href ? <Link href={href} className="link">{name}</Link> : name}</h3><p className="text-muted">{text}</p><p className="font-medium tabular-nums">{range}</p></li>)}</ul>
          <p className="mt-6 text-muted">This website presents our earthing and lightning protection range. For any other work listed here, please <Link href="/contact" className="link">send us your requirement</Link>.</p>
        </div></section>

        <section className="border-t border-line"><div className="wrap section grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div><h2>The Ash<Reg /> brand</h2>
            <div className="mt-6 max-w-[62ch] space-y-4 text-muted"><p>Ash® is the brand of Structure India. It covers gel earthing electrodes and accessories, lightning protection systems, exothermic welding material, water treatment plants, RO systems, water coolers and water vending machines.</p><p>The Ash® gel earthing electrode has a pipe-in-pipe construction. The conductor that carries the fault current is enclosed in gel compound and does not touch the soil, which protects it from corrosion and keeps the earth resistance steady through the year.</p></div>
          </div>
          <div className="bg-mist"><Image src="/img/products/electrode.webp" alt="Ash chemical earthing electrodes in G.I. and copper" width={1000} height={1000} sizes="(min-width:1024px) 45vw, 100vw" className="w-full" /></div>
        </div></section>

        <section className="border-t border-line"><div className={split}>
          <div><h2>Quality assurance</h2><p className="mt-5 max-w-[40ch] text-muted">Every product is checked at each stage, from procurement of raw material to final dispatch.</p></div>
          <div><Rows rows={quality} /><p className="mt-6"><Link href="/certifications" className="link">Certificates and test reports</Link></p></div>
        </div></section>

        <section className="border-t border-line"><div className={split}>
          <h2>Our clients</h2>
          <div><Rows rows={clients} /><p className="mt-6"><Link href="/clients" className="link">View all clients</Link></p></div>
        </div></section>

        <section className="bg-storm text-white"><div className="wrap grid gap-x-20 gap-y-10 py-16 lg:grid-cols-2 lg:py-14"><div><h2 className="text-h3">Vision</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug">To be the engineering company that government and industry rely on for electrical safety and clean water, in every state of India.</p></div><div><h2 className="text-h3">Mission</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug">To design, manufacture and install systems that meet the specification at handover, and to maintain them so that they continue to do so.</p></div></div></section>

        <section className="bg-mist"><div className={split}>
          <div><h2>Offices and presence</h2><p className="mt-5 max-w-[46ch] text-muted">Structure India undertakes supply and works in all parts of India. The company holds an Import Export Code and has supplied customers in the UAE, Uganda and Nepal.</p></div>
          <div className="grid gap-x-8 sm:grid-cols-2">{offices.map(([k, v]) => <div key={k} className="border-t border-[#c9ced5] py-5 sm:last:col-span-2"><h3 className="text-lg">{k}</h3><address className="mt-2 not-italic text-muted">{v.map((l) => <span key={l} className="block">{l}</span>)}</address></div>)}</div>
        </div></section>

        <section className={split}>
          <h2>Company details</h2>
          <Rows rows={facts} />
        </section>
      </div>

      <ContactBand title="Talk to the people who make it" text="Call Monday to Saturday, 10:00 am to 6:00 pm, or send your item list." />
    </PageTransition>
  );
}
