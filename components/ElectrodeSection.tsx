"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SLOW } from "@/lib/motion";

/** x and y (percent of the picture) are the point each note's line ends on; w is the room for its text; up is its place on the standing electrode. */
const notes = [
  { x: 22.6, y: 31, w: 16.5, up: 24, name: "Inner pipe (D1)", text: "Carries the fault current, never touches the soil" },
  { x: 40.5, y: 25, w: 14.5, up: 46, name: "Gel compound (C.C.M.)", text: "Fills the space between the pipes" },
  { x: 56.5, y: 22, w: 19, up: 71, name: "Outer pipe (D2)", text: "ISI-marked tube, galvanised 80 to 100 microns inside and out" },
  { x: 92.6, y: 38, w: 15, up: 93, name: "Terminal", text: "Two holes, T1 and T2, for the earth strip", end: true },
];

const compare: [string, string, string][] = [
  ["Construction", "One pipe", "Pipe in pipe"],
  ["Contact with the soil", "Direct, so it corrodes", "None, the compound is in between"],
  ["Earth resistance", "Goes up and down with the season", "Steady"],
  ["Filling", "Salt washes away with rain", "Compound does not dissolve"],
  ["Pit", "Large, more time to dig", "6 to 8 inch bore"],
  ["Life", "Changed every 3 to 4 years", "Fit and forget"],
];

export function ElectrodeSection() {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="wrap section">
        <h2>Inside an Ash® electrode</h2>
        <div className="relative mt-6 [container-type:inline-size] lg:mt-10">
          <ul className="hidden h-[7.5rem] lg:block">
            {notes.map((n) => (
              <li key={n.name} className={`absolute top-0 ${n.end ? "pr-3.5 text-right" : "pl-3.5"}`} style={{ width: `${n.w}%`, ...(n.end ? { right: `${100 - n.x}%` } : { left: `${n.x}%` }) }}>
                <p className="text-xl font-semibold leading-tight [font-stretch:90%]">{n.name}</p>
                <p className="mt-1.5 text-base leading-snug text-muted">{n.text}</p>
              </li>
            ))}
          </ul>
          <Image src="/img/products/electrode-cut.webp" alt="Ash electrode cut open: inner pipe, gel compound, printed outer pipe, green cap and two-hole terminal" width={2400} height={376} sizes="88rem" className="hidden h-auto w-full lg:block" />
          {notes.map((n) => <motion.span key={n.name} aria-hidden="true" className="absolute top-1 hidden w-0.5 origin-top bg-red lg:block" style={{ left: `${n.x}%`, height: `calc(7.25rem + ${(n.y * 0.1567).toFixed(2)}cqw)` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: SLOW }} />)}
        </div>
        {/* Phones and tablets: the same electrode standing up, as it goes in the ground. */}
        <div className="relative mx-auto max-w-[30rem] lg:hidden">
          <Image src="/img/products/electrode-cut-upright.webp" alt="Ash electrode cut open, standing up" width={300} height={1915} sizes="30vw" className="h-[41rem] w-auto" />
          <ul>{[...notes].reverse().map((n) => (<li key={n.name} className="absolute left-[3.1rem] right-0 border-t-2 border-red pl-[5.2rem] pt-2" style={{ top: `${100 - (n.up ?? n.x)}%` }}><p className="text-xl font-semibold leading-tight [font-stretch:90%]">{n.name}</p><p className="mt-1 leading-snug text-muted">{n.text}</p></li>))}</ul>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h3 className="text-[1.9rem] [font-stretch:86%]">Compared with an ordinary earthing pipe</h3>
            <p className="mt-4 max-w-[42ch] text-muted">Made as per IS 3043 and tested at CPRI, Bhopal and RDSO, Lucknow.</p>
            <p className="mt-6"><Link href="/products/chemical-earthing-electrode" className="link">Models and sizes</Link></p>
          </div>
          <table className="w-full table-fixed border-collapse text-left max-sm:text-base">
            <thead><tr className="border-b-2 border-ink"><th scope="col" className="w-[29%] pb-3 pr-3 sm:w-[26%]"><span className="sr-only">Point</span></th><th scope="col" className="w-[34%] pb-3 pr-3 font-semibold sm:w-[37%]">Ordinary pipe</th><th scope="col" className="bg-white px-4 pb-3 pt-3 font-semibold text-red sm:px-6">Ash® electrode</th></tr></thead>
            <tbody>{compare.map(([k, a, b]) => (<tr key={k} className="border-b border-[#c9ced5] align-top"><th scope="row" className="py-3.5 pr-4 font-semibold leading-snug">{k}</th><td className="py-3.5 pr-4 leading-snug text-muted">{a}</td><td className="bg-white px-4 py-3.5 font-semibold leading-snug sm:px-6">{b}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
