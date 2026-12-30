"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { jointGroups, type Conductor } from "@/lib/products";
import { ItemCard } from "./ui";

const conductors: Conductor[] = ["Cable", "Rod", "Strip", "Steel"];
const noop = () => () => {};

/** Pick two conductors and only their group of joints stays. Without JavaScript the picker is not drawn and every group shows. */
export function JointFinder() {
  const id = useId();
  const js = useSyncExternalStore(noop, () => true, () => false);
  const [pick, setPick] = useState<[Conductor | null, Conductor | null]>([null, null]);
  const [a, b] = pick;
  const match = a && b ? jointGroups.find(({ pair: [x, y] }) => (x === a && y === b) || (x === b && y === a)) : undefined;
  const shown = a && b ? (match ? [match] : []) : jointGroups;

  const choice = (n: 0 | 1, legend: string) => (
    <fieldset>
      <legend className="font-medium">{legend}</legend>
      <div className="mt-2 grid grid-cols-4 gap-px border border-line bg-line">
        {conductors.map((c) => (
          <label key={c} className={`flex min-h-12 cursor-pointer items-center justify-center px-2 text-center font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 ${pick[n] === c ? "bg-ink text-white" : "bg-white hover:bg-mist"}`}>
            <input type="radio" name={`${id}-${n}`} value={c} checked={pick[n] === c} onChange={() => setPick(n ? [a, c] : [c, b])} className="sr-only" />{c}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <section id="joints" aria-labelledby={`${id}-h`} className="border-t border-line">
      <div className="wrap section">
        <h2 id={`${id}-h`}>Find your joint</h2>
        {js && (
          <div className="mt-8 grid items-end gap-x-8 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
            {choice(0, "Join this")}
            {choice(1, "to this")}
            <button type="button" className="link justify-self-start md:mb-3" onClick={() => setPick([null, null])}>Show all joints</button>
          </div>
        )}
        <div aria-live="polite">
          {a && b && (match ? <p className="sr-only">Showing {match.name}, {match.joints.length} joints.</p> : (
            <p className="mt-10 max-w-[60ch] border-l-4 border-red pl-5 text-lg">This joint is made to order. Send us both conductors and their sizes. <Link href="/contact?product=exothermic-welding-material" className="link whitespace-nowrap">Open the enquiry form</Link></p>
          ))}
        </div>
        {shown.map((g) => (
          <div key={g.id} id={g.id} className="mt-14 scroll-mt-28">
            <h3>{g.name}</h3>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">{g.joints.map((j) => <ItemCard key={j.id} a={j} code={j.code} heading="h4" />)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
