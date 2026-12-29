import type { Metadata } from "next";
import Link from "next/link";
import { ElectrodeSection } from "@/components/ElectrodeSection";
import { Hero } from "@/components/Hero";
import { OrderSteps } from "@/components/OrderSteps";
import { RadiusPlan } from "@/components/RadiusPlan";
import { Range } from "@/components/Range";
import { ClientLogo, ContactBand, Uses } from "@/components/ui";
import { certificates, clientGroups } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

const homeCertificates = ["CPRI", "RDSO", "DMRC", "ISO 9001:2015", "ISO 14001:2015", "ISO 45001:2018"];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Range />
      <ElectrodeSection />
      <RadiusPlan />

      <section className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <h2>Where Ash earthing is used</h2>
          <Uses limit={8} className="mt-9 gap-x-10 border-b border-line sm:columns-2 [&>li]:break-inside-avoid" />
          <p className="mt-6"><Link href="/clients" className="link">See all places of use</Link></p>
        </div>
        <div>
          <h2>Who has used it</h2>
          <ul className="mt-9 grid grid-cols-3 border-l border-t border-line sm:grid-cols-4">
            {clientGroups.flatMap((g) => g.clients).map((c) => <li key={c.file} className="grid h-[6.35rem] place-items-center border-b border-r border-line p-3 transition-colors duration-150 hover:bg-mist"><ClientLogo c={c} className="max-w-full" /></li>)}
            <li className="border-b border-r border-line max-sm:col-span-3"><Link href="/clients" className="grid size-full min-h-14 place-items-center p-3 text-center font-semibold leading-tight transition-colors duration-150 hover:bg-mist active:bg-mist">See them by sector</Link></li>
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
