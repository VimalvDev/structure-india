import Link from "next/link";
import { ElectrodeSection } from "@/components/ElectrodeSection";
import { Hero } from "@/components/Hero";
import { RadiusPlan } from "@/components/RadiusPlan";
import { Range } from "@/components/Range";
import { ClientLogo, ContactBand, Uses } from "@/components/ui";
import { certificates, clientGroups, orderSteps } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Range />
      <ElectrodeSection />
      <RadiusPlan />

      <section className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <h2>Where Ash® earthing is used</h2>
          <Uses className="mt-9 gap-x-10 border-b border-line sm:columns-2 [&>li]:break-inside-avoid" />
        </div>
        <div>
          <h2>Who has used it</h2>
          <ul className="mt-9 grid grid-cols-3 border-l border-t border-line sm:grid-cols-4">
            {clientGroups.flatMap((g) => g.clients).map((c) => <li key={c.file} className="grid h-[6.35rem] place-items-center border-b border-r border-line p-3"><ClientLogo c={c} className="max-w-full" /></li>)}
            <li className="border-b border-r border-line max-sm:col-span-3"><Link href="/clients" className="grid size-full min-h-14 place-items-center p-3 text-center font-semibold leading-tight hover:bg-mist">See them by sector</Link></li>
          </ul>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2>How to order</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map((s, i) => (<li key={s.name} className="grid grid-cols-[auto_1fr] gap-x-4 border-t-2 border-ink pt-4"><span className="text-[2.6rem] font-semibold leading-[.9] text-red [font-stretch:80%]">{i + 1}</span><div><h3>{s.name}</h3><p className="mt-2 text-muted">{s.text}</p></div></li>))}
          </ol>
          <div className="mt-14 grid gap-x-16 gap-y-5 border-t border-[#c9ced5] pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <div><h3 className="text-[1.6rem]">Documents available with your order</h3><p className="mt-3"><Link href="/certifications" className="link">Certificates and test reports</Link></p></div>
            <ul className="gap-x-10 leading-snug sm:columns-2 lg:columns-3">{certificates.map((c) => <li key={c.name} className="break-inside-avoid pb-3"><span className="font-semibold">{c.name}</span><span className="block text-base text-muted">{c.kind}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <ContactBand />
    </PageTransition>
  );
}
