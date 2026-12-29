"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SPRING, base, slow } from "@/lib/motion";
import { radius } from "@/lib/products";
import { useReveal } from "./useReveal";

const levels = ["I", "II", "III", "IV"];
const M = 2.55; // drawing units per metre

/** Protection radius from the NF C 17-102 tables in lib/products.ts, drawn to scale over a cricket ground. */
export function RadiusPlan() {
  const [model, setModel] = useState<"60" | "15">("60");
  const [height, setHeight] = useState(5);
  const [level, setLevel] = useState(3);
  const heights = Object.keys(radius[model]).map(Number);
  const step = Math.max(0, heights.indexOf(height));
  const metres = (radius[model][height] ?? radius[model][5])[level];
  const r = useMotionValue(metres * M);
  const edge = useTransform(r, (v) => 320 + v);
  // The figure sits inside the red circle when it fits (about 120 units wide), otherwise just past the edge with a dark outline.
  const fits = (v: number) => v >= 165;
  const labelX = useTransform(r, (v) => (fits(v) ? 340 : 332 + v));
  const halo = useTransform(r, (v) => (fits(v) ? 0 : 8));
  const shown = useMotionValue(metres);
  const label = useTransform(shown, (v) => `${Math.round(v)} m`);
  // First seen: the circle grows from the mast and the number counts up. After that every change, slider included, eases to the new radius.
  const [fig, phase] = useReveal<HTMLElement>();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (phase === "armed") { r.set(0); shown.set(0); return; }
    if (reduce) { r.set(metres * M); shown.set(metres); return; }
    const a = animate(r, metres * M, SPRING), b = animate(shown, metres, slow);
    return () => { a.stop(); b.stop(); };
  }, [metres, phase, reduce, r, shown]);
  const pick = (m: "60" | "15") => { setModel(m); if (!radius[m][height]) setHeight(5); };
  const seg = (on: boolean) => `relative min-h-12 flex-1 px-3 font-semibold transition-colors duration-280 ${on ? "text-ink" : "hover:bg-white/10"}`;
  // The white block slides to the chosen option.
  const chosen = (group: string, on: boolean, label: string) => <>{on && <motion.span layoutId={group} className="absolute inset-0 bg-white" transition={base} />}<span className="relative">{label}</span></>;

  return (
    <section className="bg-storm text-white">
      <div className="wrap grid items-center gap-x-16 gap-y-10 py-(--section) lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h2 className="max-w-[19ch]">One Ash Stormflash 60 covers more than a cricket ground</h2>
          <p className="mt-5 max-w-[52ch] text-white/85">Set the model, mast height and protection level to read the radius from the NF C 17-102 (2011) tables. Level I is the strictest. The level for your building comes from its risk assessment.</p>
          <div className="mt-8 max-w-[34rem] space-y-6">
            <fieldset><legend className="mb-2 font-medium">Model</legend><div className="flex border border-white/50">{(["60", "15"] as const).map((m) => <button key={m} type="button" aria-pressed={model === m} onClick={() => pick(m)} className={seg(model === m)}>{chosen("radius-model", model === m, `Ash Stormflash ${m}`)}</button>)}</div></fieldset>
            <fieldset><legend className="mb-2 font-medium">Protection level</legend><div className="flex divide-x divide-white/50 border border-white/50">{levels.map((l, i) => <button key={l} type="button" aria-pressed={level === i} aria-label={`Level ${l}`} onClick={() => setLevel(i)} className={seg(level === i)}>{chosen("radius-level", level === i, l)}</button>)}</div></fieldset>
            <div>
              <label htmlFor="mast" className="flex justify-between font-medium"><span>Mast height above the area to protect</span><output htmlFor="mast" className="font-semibold tabular-nums">{height} m</output></label>
              <input id="mast" type="range" min={0} max={heights.length - 1} step={1} value={step} aria-valuetext={`${height} metres`} onChange={(e) => setHeight(heights[Number(e.target.value)])} className="mt-3 h-8 w-full cursor-pointer accent-red" />
            </div>
          </div>
          <p className="mt-6"><Link href={`/products/stormflash-${model}-ese-air-terminal`} className="link hover:text-white">Ash Stormflash {model} details</Link></p>
        </div>
        <figure ref={fig}>
          <svg viewBox="0 0 640 640" className="block h-auto w-full" role="img" aria-label={`Protection radius ${metres} metres, drawn to scale over a cricket ground with a 70 metre boundary`}>
            <defs><pattern id="grid" width={25 * M} height={25 * M} patternUnits="userSpaceOnUse" x="320" y="320"><path d={`M0 0H${25 * M}M0 0V${25 * M}`} stroke="#fff" strokeOpacity=".13" /></pattern></defs>
            <rect width="640" height="640" fill="url(#grid)" />
            <motion.circle cx="320" cy="320" r={r} fill="var(--color-red)" fillOpacity=".9" />
            <g fill="none" stroke="#fff" strokeWidth="2"><circle cx="320" cy="320" r={70 * M} /><circle cx="320" cy="320" r={27.4 * M} strokeDasharray="7 7" strokeOpacity=".75" /><rect x={320 - 1.52 * M} y={320 - 10.06 * M} width={3.05 * M} height={20.1 * M} fill="#fff" stroke="none" opacity=".9" /></g>
            <motion.line x1="320" y1="320" x2={edge} y2="320" stroke="#fff" strokeWidth="2.5" />
            <circle cx="320" cy="320" r="7" fill="#fff" />
            <motion.text x={labelX} y="306" fill="#fff" stroke="var(--color-storm)" strokeWidth={halo} strokeLinejoin="round" paintOrder="stroke" fontSize="42" fontWeight="600" style={{ fontFamily: "var(--font-display)" }}>{label}</motion.text>
            <text fill="#fff" textAnchor="middle" className="[font-size:25px] lg:[font-size:17px]"><tspan x="320" y={320 + 42 * M}>Cricket ground,</tspan><tspan x="320" dy="1.25em">70 m boundary</tspan></text>
          </svg>
          <figcaption className="mt-3 text-[0.9375rem] text-white/75">Drawn to scale, seen from above. Each grid square is 25&nbsp;m.</figcaption>
        </figure>
      </div>
    </section>
  );
}
