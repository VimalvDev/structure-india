import type { Metadata } from "next";
import { EngineerForm } from "@/components/EngineerForm";
import { PageTransition } from "@/components/PageTransition";
import { PageHead } from "@/components/ui";
import { engineerHelp, keepReady, phones } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/talk-to-our-engineers" }, title: "Talk to our engineers", description: "Tell us about your site and our engineers will work out the electrode, the number of earth pits and the lightning arrester." };

export default function TalkToOurEngineers() {
  return (
    <PageTransition>
      <PageHead title="Talk to our engineers" text="Tell us about the site and we will work out the earthing or lightning protection: which electrode, how many pits, which arrester and where it goes." crumb={[["Talk to our engineers"]]} art="sf60" artClass="!w-[17rem]" />
      <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <h2>What we can help with</h2>
        <dl className="border-b border-line">{engineerHelp.map(([k, t]) => <div key={k} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]"><dt className="font-semibold">{k}</dt><dd className="text-muted">{t}</dd></div>)}</dl>
      </section>
      <div className="border-t border-line">
        <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <EngineerForm />
          <aside className="h-fit space-y-12 lg:sticky lg:top-28">
            <div><h2 className="text-h3">Keep these ready</h2><ul className="mt-4 border-b border-line">{keepReady.map((k) => <li key={k} className="border-t border-line py-3">{k}</li>)}</ul></div>
            <div>
              <h2 className="text-h3">What you get back</h2>
              <p className="mt-4 text-muted">A list of items with quantities, the number and position of the pits, and a written quotation.</p>
              <p className="mt-5">{phones.map((t) => <a key={t.label} className="tap block w-fit font-semibold hover:underline" href={t.href}>{t.label}</a>)}</p>
              <p className="mt-2 text-muted">Monday to Saturday, 10:00 am to 6:00 pm</p>
            </div>
          </aside>
        </div>
      </div>
    </PageTransition>
  );
}
