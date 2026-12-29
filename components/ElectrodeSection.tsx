"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { BASE, SLOW, base, fast, slow } from "@/lib/motion";
import { useReveal } from "./useReveal";

/** x and y (percent of the picture) are the point each note's line ends on; w is the room for its text; up is its place on the standing electrode.
 *  part is where that part runs along the electrode, in percent from the tip (left in the wide picture, bottom in the standing one). */
const notes = [
  { x: 22.6, y: 31, w: 16.5, up: 24, part: [3.5, 31], name: "Inner pipe (D1)", text: "Carries the fault current, never touches the soil" },
  { x: 40.5, y: 25, w: 14.5, up: 46, part: [31, 49], name: "Gel compound (C.C.M.)", text: "Fills the space between the pipes" },
  { x: 56.5, y: 22, w: 19, up: 71, part: [49, 84.5], name: "Outer pipe (D2)", text: "ISI-marked tube, galvanised 80 to 100 microns inside and out" },
  { x: 92.6, y: 38, w: 15, up: 93, part: [84.5, 97], name: "Terminal", text: "Two holes, T1 and T2, for the earth strip", end: true },
];

const compare: [string, string, string][] = [
  ["Construction", "One pipe", "Pipe in pipe"],
  ["Contact with the soil", "Direct, so it corrodes", "None, the compound is in between"],
  ["Earth resistance", "Goes up and down with the season", "Changes little between summer and monsoon"],
  ["Filling", "Salt washes away with rain", "Compound does not dissolve"],
  ["Pit", "Large, more time to dig", "6 to 8 inch bore"],
  ["Life", "Changed every 3 to 4 years", "No salt and no yearly watering. Test it once a year."],
];

const now = { duration: 0 };

export function ElectrodeSection() {
  // First seen: the electrode is revealed from the tip, then the lines drop, then the notes appear.
  const [fig, phase] = useReveal<HTMLDivElement>();
  const [table, tablePhase] = useReveal<HTMLTableElement>();
  const [settled, setSettled] = useState(false);
  const hide = phase === "armed";
  const intro = phase === "play" && !settled;
  // One part at a time: hover, focus or tap a note to pick out its part of the electrode.
  const [on, setOn] = useState<number | null>(null);
  const lit = (i: number) => on === null || on === i;
  const mouse = (i: number | null) => (e: PointerEvent) => { if (e.pointerType === "mouse") setOn(i); };
  const note = (n: (typeof notes)[number], i: number, cls: string) => (
    <motion.button type="button" aria-pressed={on === i} className={`block w-full ${n.end ? "text-right" : "text-left"} ${cls}`}
      onPointerEnter={mouse(i)} onPointerLeave={mouse(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)} onClick={() => setOn(i)}
      initial={false} animate={{ opacity: hide ? 0 : lit(i) ? 1 : 0.4, y: hide ? 8 : 0 }}
      transition={hide ? now : intro ? { ...base, delay: SLOW + BASE + i * 0.08 } : fast}
      onAnimationComplete={() => { if (phase === "play" && i === notes.length - 1) setSettled(true); }}>
      <span className="block text-xl font-semibold leading-tight">{n.name}</span>
      <span className="mt-1.5 block text-base leading-snug text-muted">{n.text}</span>
    </motion.button>
  );
  const dim = (vertical: boolean) => notes.map((n, i) => (
    <motion.span key={n.name} aria-hidden="true" className={`absolute bg-mist ${vertical ? "inset-x-0" : "inset-y-0"}`}
      style={vertical ? { bottom: `${n.part[0]}%`, height: `${n.part[1] - n.part[0]}%` } : { left: `${n.part[0]}%`, width: `${n.part[1] - n.part[0]}%` }}
      initial={false} animate={{ opacity: lit(i) ? 0 : 0.7 }} transition={fast} />
  ));
  const reveal = (from: string) => ({ initial: false as const, animate: { clipPath: hide ? from : "inset(0% 0% 0% 0%)" }, transition: hide ? now : slow });

  return (
    <section className="overflow-hidden bg-mist">
      <div className="wrap section">
        <h2>Inside an Ash electrode</h2>
        <div ref={fig}>
          <div className="relative mt-6 [container-type:inline-size] lg:mt-10">
            <ul className="hidden h-[7.5rem] lg:block">
              {notes.map((n, i) => (
                <li key={n.name} className={`absolute top-0 ${n.end ? "pr-3.5" : "pl-3.5"}`} style={{ width: `${n.w}%`, ...(n.end ? { right: `${100 - n.x}%` } : { left: `${n.x}%` }) }}>{note(n, i, "")}</li>
              ))}
            </ul>
            <motion.div className="relative hidden lg:block" {...reveal("inset(0% 100% 0% 0%)")}>
              <Image src="/img/products/electrode-cut.webp" alt="Ash electrode cut open: inner pipe, gel compound, printed outer pipe, green cap and two-hole terminal" width={2400} height={376} sizes="88rem" className="block h-auto w-full" />
              {dim(false)}
            </motion.div>
            {notes.map((n, i) => <motion.span key={n.name} aria-hidden="true" className="absolute top-1 hidden w-0.5 origin-top bg-red lg:block" style={{ left: `${n.x}%`, height: `calc(7.25rem + ${(n.y * 0.1567).toFixed(2)}cqw)` }} initial={false} animate={{ scaleY: hide ? 0 : 1, opacity: lit(i) ? 1 : 0.3 }} transition={{ scaleY: hide ? now : { ...base, delay: intro ? SLOW + i * 0.08 : 0 }, opacity: fast }} />)}
          </div>
          {/* Phones and tablets: the same electrode standing up, as it goes in the ground. */}
          <div className="relative mx-auto max-w-[30rem] lg:hidden">
            <motion.div className="relative w-fit" {...reveal("inset(100% 0% 0% 0%)")}>
              <Image src="/img/products/electrode-cut-upright.webp" alt="Ash electrode cut open, standing up" width={300} height={1915} sizes="30vw" className="h-[41rem] w-auto" />
              {dim(true)}
            </motion.div>
            <ul>{[...notes].reverse().map((n) => { const i = notes.indexOf(n); return (<li key={n.name} className="absolute left-[3.1rem] right-0" style={{ top: `${100 - n.up}%` }}>{note({ ...n, end: false }, i, "border-t-2 border-red pl-[5.2rem] pt-2 [&>span:last-child]:mt-1")}</li>); })}</ul>
          </div>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-8 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h3>Compared with an ordinary earthing pipe</h3>
            <p className="mt-4 max-w-[42ch] text-muted">Made as per IS 3043 and tested at CPRI, Bhopal and RDSO, Lucknow.</p>
            <p className="mt-6"><Link href="/products/chemical-earthing-electrode" className="link">Models and sizes</Link></p>
          </div>
          {/* First seen: the Ash column wipes in from the left, once. */}
          <table ref={table} className="w-full table-fixed border-collapse text-left max-sm:text-base">
            <thead><tr className="border-b-2 border-ink"><th scope="col" className="w-[29%] pb-3 pr-3 sm:w-[26%]"><span className="sr-only">Point</span></th><th scope="col" className="w-[34%] pb-3 pr-3 font-semibold sm:w-[37%]">Ordinary pipe</th><motion.th scope="col" className="bg-white px-4 pb-3 pt-3 font-semibold text-red sm:px-6" {...wipe(tablePhase)}>Ash electrode</motion.th></tr></thead>
            <tbody>{compare.map(([k, a, b]) => (<tr key={k} className="border-b border-[#c9ced5] align-top transition-colors duration-150 hover:bg-steel"><th scope="row" className="py-3.5 pr-4 font-semibold leading-snug">{k}</th><td className="py-3.5 pr-4 leading-snug text-muted">{a}</td><motion.td className="bg-white px-4 py-3.5 font-semibold leading-snug sm:px-6" {...wipe(tablePhase)}>{b}</motion.td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const wipe = (phase: "static" | "armed" | "play") => ({ initial: false as const, animate: { clipPath: phase === "armed" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 0%)" }, transition: phase === "armed" ? now : slow });
