import type { ReactNode } from "react";
import { legal } from "@/lib/site";
import { ContactBand, PageHead } from "./ui";
import { PageTransition } from "./PageTransition";

/** Privacy policy and terms: one readable column of short sections. */
export function LegalPage({ title, text, crumb, sections }: { title: string; text: string; crumb: string; sections: [string, ReactNode][] }) {
  return (
    <PageTransition>
      <PageHead title={title} text={text} crumb={[[crumb]]} />
      <div className="wrap section">
        <div className="max-w-[68ch]">
          <p className="text-base text-muted">Last updated: {legal.updated}</p>
          {sections.map(([h, body]) => (
            <section key={h} className="mt-10 border-t border-line pt-6 [&_li]:mt-2 [&_li]:pl-1 [&_p+p]:mt-4 [&_p+ul]:mt-3 [&_ul+p]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
              <h2 className="text-h3">{h}</h2>
              <div className="mt-4">{body}</div>
            </section>
          ))}
        </div>
      </div>
      <ContactBand />
    </PageTransition>
  );
}
