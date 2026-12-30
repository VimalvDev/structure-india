import type { Metadata } from "next";
import Link from "next/link";
import { ElectrodeSection } from "@/components/ElectrodeSection";
import { Hero } from "@/components/Hero";
import { OrderSteps } from "@/components/OrderSteps";
import { RadiusPlan } from "@/components/RadiusPlan";
import { Range } from "@/components/Range";
import { ClientTile, ContactBand, MetalChartsCredit, clientGrid } from "@/components/ui";
import { certificates, clientGroups, industries } from "@/lib/site";
import { HomeRate } from "@/components/TodayRate";
import { indiaToday, isStale } from "@/lib/copper";
import { getMetalPrices } from "@/lib/metal-prices";
import { PageTransition } from "@/components/PageTransition";

const homeClients = ["BHEL", "SAIL", "BSNL", "HPCL", "BEL", "NPCIL", "BARC", "NTPC", "GAIL", "State Bank of India", "Tata"];
const homeCertificates = ["CPRI", "RDSO", "DMRC", "ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018"];

export const metadata: Metadata = { alternates: { canonical: "/" } };
// The copper line under the products reads the same cached rate as /metal-prices.
export const revalidate = 3600;

export default async function Home() {
  const copper = (await getMetalPrices())?.days.at(-1);
  return (
    <PageTransition>
      <Hero />
      <Range />
      {copper && (
        <div className="wrap"><p className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-y border-line py-4"><HomeRate date={copper.date} rate={copper.rate} staleAtRender={isStale(copper.date, indiaToday())} /><Link href="/metal-prices" className="link">See the price index</Link><MetalChartsCredit /></p></div>
      )}
      <ElectrodeSection />
      <RadiusPlan />

      <section className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <h2>Where Ash earthing is used</h2>
          <ul className="mt-9 border-b border-line">{industries.map((s) => <li key={s.id}><Link href={`/industries#${s.id}`} className="group grid gap-x-8 gap-y-0.5 border-t border-line py-4 transition-colors duration-150 hover:bg-mist sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"><span className="font-semibold group-hover:underline group-hover:underline-offset-4">{s.name}</span><span className="text-base leading-snug text-muted">{s.needs}</span></Link></li>)}</ul>
          <p className="mt-6"><Link href="/industries" className="link">Industries we serve</Link></p>
        </div>
        <div>
          <h2>Who has used it</h2>
          <ul className={`${clientGrid} mt-9 grid-cols-2 xs:grid-cols-3 sm:grid-cols-4`}>
            {homeClients.map((n) => clientGroups.flatMap((g) => g.clients).find((c) => c.name === n)!).map((c) => <ClientTile key={c.name} c={c} />)}
            <li className="h-[104px] border border-line"><Link href="/clients" className="grid size-full place-items-center p-3 text-center font-semibold leading-tight transition-colors duration-150 hover:bg-mist active:bg-mist">All clients and orders</Link></li>
          </ul>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2>How to order</h2>
          <OrderSteps />
          <div className="mt-14 grid gap-x-16 gap-y-5 border-t border-[#c9ced5] pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div><h3>Documents available with your order</h3><p className="mt-3"><Link href="/certifications" className="link">All certificates</Link></p></div>
            <ul className="gap-x-10 leading-snug sm:columns-2 lg:columns-3">{certificates.filter((c) => homeCertificates.includes(c.name)).map((c) => <li key={c.name} className="break-inside-avoid pb-3"><span className="font-semibold">{c.name}</span><span className="block text-base text-muted">{c.kind}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <ContactBand />
    </PageTransition>
  );
}
