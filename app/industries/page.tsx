import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/PageTransition";
import { Button, ContactBand, Models, PageHead } from "@/components/ui";
import { industries } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/industries" }, title: "Industries we serve", description: "What needs earthing at telecom, power, railway, oil and gas, factory and building sites, the usual target resistance and the Ash® products that suit each." };

export default function Industries() {
  return (
    <PageTransition>
      <PageHead title="Industries we serve" text="What needs earthing at each kind of site, the usual target resistance and the Ash® products that suit it." crumb={[["Industries"]]} art="rods" artClass="!w-[22rem]" />
      <div className="wrap pb-6">
        {industries.map((s, i) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-28 gap-x-12 gap-y-6 border-t border-line py-12 lg:grid-cols-12 lg:py-14">
            <h2 className="grid grid-cols-[2.6rem_1fr] text-h3 lg:col-span-4"><span className="text-red">{i + 1}</span>{s.name}</h2>
            <div className="lg:col-span-8">
              <dl className="border-b border-line [&>div]:grid [&>div]:gap-x-8 [&>div]:gap-y-1 [&>div]:border-t [&>div]:border-line [&>div]:py-4 sm:[&>div]:grid-cols-[11rem_1fr] [&_dt]:text-muted">
                <div><dt>What needs earthing</dt><dd>{s.needs}</dd></div>
                <div><dt>Usual target</dt><dd><span className="font-semibold">{s.target}</span><span className="mt-1 block text-base text-muted">Your consultant&apos;s figure always takes precedence.</span></dd></div>
                <div><dt>Products</dt><dd>{s.products.map(([t, href], k) => <span key={t}>{k > 0 && ", "}{href ? <Link href={href} className="link"><Models text={t} /></Link> : <Models text={t} />}</span>)}</dd></div>
                <div><dt>Clients</dt><dd>{s.clients}</dd></div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3"><Button href="/contact">Ask for a price</Button><Button href="/talk-to-our-engineers" variant="line">Talk to our engineers</Button></div>
            </div>
          </section>
        ))}
      </div>
      <ContactBand />
    </PageTransition>
  );
}
