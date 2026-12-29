import type { Metadata } from "next";
import { ClientLogo, ContactBand, PageHead, Reg, Uses } from "@/components/ui";
import { clientGroups } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/clients" }, title: "Clients", description: "Power, defence, railways, banks, telecom operators and manufacturers that have used Ash earthing and lightning protection." };

export default function Clients() {
  return (
    <PageTransition>
      <PageHead title={<>Who has used Ash<Reg /></>} text="Power companies, defence, railways, banks, telecom operators and manufacturers across India." crumb={[["Clients"]]} art="passive" artClass="!w-[22rem]" />
      <section className="wrap section">
        {clientGroups.map((g) => (<div key={g.group} className="grid items-center gap-x-10 gap-y-6 border-t border-line py-10 lg:grid-cols-[17rem_minmax(0,1fr)]"><h2 className="text-h3">{g.group}</h2><ul className="grid grid-cols-2 gap-x-8 gap-y-6 xs:grid-cols-3 lg:grid-cols-5">{g.clients.map((c) => <li key={c.file} className="grid h-20 place-items-center"><ClientLogo c={c} className="max-h-full max-w-full" /></li>)}</ul></div>))}
        <p className="border-t border-line pt-6 text-[0.9375rem] text-muted">Logos belong to their owners and are shown only to indicate past supply and installation. References and purchase order summaries are shared on request.</p>
      </section>
      <section className="border-t border-line"><div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"><h2>Where it is used</h2><Uses className="gap-x-10 border-b border-line sm:columns-2 [&>li]:break-inside-avoid" /></div></section>
      <ContactBand />
    </PageTransition>
  );
}
