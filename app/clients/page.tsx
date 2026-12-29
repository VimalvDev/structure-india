import type { Metadata } from "next";
import { ClientTile, ContactBand, PageHead, Reg, Uses, clientGrid } from "@/components/ui";
import { clientGroups, orders } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

// Year range comes from the table, so a new order is one line in lib/site.ts.
const years = orders.map(([y]) => y).sort();
const span = `${years[0]} to ${years.at(-1)}`;

export const metadata: Metadata = { alternates: { canonical: "/clients" }, title: "Clients", description: `Ash earthing and lightning arrester orders for BHEL, SAIL, BEL, HPCL, NPCIL, BARC and other government buyers, ${span}.` };

export default function Clients() {
  return (
    <PageTransition>
      <PageHead title={<>Who has used Ash<Reg /></>} text={`We supply and install earthing and lightning protection across India, for government buyers and private companies. The orders below are a selection from ${span}, each accepted or completed by the buyer.`} crumb={[["Clients"]]} art="passive" artClass="!w-[22rem]" />
      <section className="wrap section">
        <h2 id="orders">Selected government and PSU orders</h2>
        {/* Phones: each row stacks: the year small, the client in bold, then the item. The labels stay for screen readers only. */}
        <table aria-labelledby="orders" className="spec stack mt-7"><thead><tr><th scope="col" className="w-[10%]">Year</th><th scope="col" className="w-[45%]">Client</th><th scope="col">Supplied</th></tr></thead>
          <tbody>{orders.map(([year, client, what]) => <tr key={year + client + what}><td className="tabular-nums max-sm:text-sm max-sm:text-muted"><span className="sr-only sm:hidden">Year: </span>{year}</td><th scope="row" className="!font-medium max-sm:!font-semibold">{client}</th><td className="text-muted"><span className="sr-only sm:hidden">Supplied: </span>{what}</td></tr>)}</tbody></table>
        <p className="mt-4 text-base text-muted">This is a selection, not our full list. Year of acceptance or completion. Ask us for order copies that match your tender.</p>
      </section>
      <section className="wrap pb-(--section)">
        {clientGroups.map((g) => (<div key={g.group} className="grid items-center gap-x-10 gap-y-6 border-t border-line py-10 lg:grid-cols-[17rem_minmax(0,1fr)]"><h2 className="text-h3">{g.group}</h2><ul className={`${clientGrid} grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`}>{g.clients.map((c) => <ClientTile key={c.name} c={c} />)}</ul></div>))}
        <p className="border-t border-line pt-6 text-[0.9375rem] text-muted">Logos belong to their owners and are shown only to indicate past supply and installation. References and purchase order summaries are shared on request.</p>
      </section>
      <section className="border-t border-line"><div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"><h2>Where it is used</h2><Uses className="gap-x-10 border-b border-line sm:columns-2 [&>li]:break-inside-avoid" /></div></section>
      <ContactBand title="Need a past order for your tender?" text="Tell us the product, year and quantity your tender asks for, and we will check which order copies match." />
    </PageTransition>
  );
}
