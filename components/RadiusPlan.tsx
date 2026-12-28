"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { radius } from "@/lib/products";

const levels = ["I", "II", "III", "IV"];
const M = 2.55; // drawing units per metre

/** Protection radius from the catalogue tables, drawn to scale over a cricket ground. */
export function RadiusPlan() {
  const [model, setModel] = useState<"60" | "15">("60");
  const [height, setHeight] = useState(5);
  const [level, setLevel] = useState(3);
  const heights = Object.keys(radius[model]).map(Number);
  const step = Math.max(0, heights.indexOf(height));
  const metres = (radius[model][height] ?? radius[model][5])[level];
  const r = useMotionValue(metres * M);
  const edge = useTransform(r, (v) => 320 + v);
  useEffect(() => { const c = animate(r, metres * M, { type: "spring", stiffness: 130, damping: 20 }); return () => c.stop(); }, [metres, r]);
  const pick = (m: "60" | "15") => { setModel(m); if (!radius[m][height]) setHeight(5); };
  const seg = (on: boolean) => `min-h-12 flex-1 px-3 font-semibold ${on ? "bg-white text-ink" : "hover:bg-white/10"}`;

  return (
    <section className="bg-storm text-white">
      <div className="wrap grid items-center gap-x-16 gap-y-10 py-[clamp(3.75rem,6vw,5.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <h2 className="max-w-[17ch]">One Stormflash 60 covers more than a cricket ground</h2>
          <p className="mt-5 max-w-[52ch] text-white/85">Set the model, mast height and protection level to read the radius from the NF C 17-102 (2011) tables. Level I is the strictest. The level for your building comes from its risk assessment.</p>
          <div className="mt-8 max-w-[34rem] space-y-6">
            <fieldset><legend className="mb-2 font-medium">Model</legend><div className="flex border border-white/50">{(["60", "15"] as const).map((m) => <button key={m} type="button" aria-pressed={model === m} onClick={() => pick(m)} className={seg(model === m)}>Stormflash {m}</button>)}</div></fieldset>
            <fieldset><legend className="mb-2 font-medium">Protection level</legend><div className="flex divide-x divide-white/50 border border-white/50">{levels.map((l, i) => <button key={l} type="button" aria-pressed={level === i} aria-label={`Level ${l}`} onClick={() => setLevel(i)} className={seg(level === i)}>{l}</button>)}</div></fieldset>
            <div>
              <label htmlFor="mast" className="flex justify-between font-medium"><span>Mast height above the area to protect</span><output htmlFor="mast" className="font-semibold tabular-nums">{height} m</output></label>
              <input id="mast" type="range" min={0} max={heights.length - 1} step={1} value={step} aria-valuetext={`${height} metres`} onChange={(e) => setHeight(heights[Number(e.target.value)])} className="mt-3 h-8 w-full cursor-pointer accent-red" />
            </div>
          </div>
          <p className="mt-6"><Link href={`/products/stormflash-${model}-ese-air-terminal`} className="link hover:text-white">Stormflash {model} details</Link></p>
        </div>
        <figure>
          <svg viewBox="0 0 640 640" className="block h-auto w-full" role="img" aria-label={`Protection radius ${metres} metres, drawn to scale over a cricket ground with a 70 metre boundary`}>
            <defs><pattern id="grid" width={25 * M} height={25 * M} patternUnits="userSpaceOnUse" x="320" y="320"><path d={`M0 0H${25 * M}M0 0V${25 * M}`} stroke="#fff" strokeOpacity=".13" /></pattern></defs>
            <rect width="640" height="640" fill="url(#grid)" />
            <motion.circle cx="320" cy="320" r={r} fill="var(--color-red)" fillOpacity=".9" />
            <g fill="none" stroke="#fff" strokeWidth="2"><circle cx="320" cy="320" r={70 * M} /><circle cx="320" cy="320" r={27.4 * M} strokeDasharray="7 7" strokeOpacity=".75" /><rect x={320 - 1.52 * M} y={320 - 10.06 * M} width={3.05 * M} height={20.1 * M} fill="#fff" stroke="none" opacity=".9" /></g>
            <motion.line x1="320" y1="320" x2={edge} y2="320" stroke="#fff" strokeWidth="2.5" />
            <circle cx="320" cy="320" r="7" fill="#fff" />
            <text x={320 + 30 * M} y="306" fill="#fff" fontSize="42" fontWeight="600" style={{ fontStretch: "85%" }}>{metres} m</text>
            <text fill="#fff" textAnchor="middle" className="[font-size:25px] lg:[font-size:17px]"><tspan x="320" y={320 + 42 * M}>Cricket ground,</tspan><tspan x="320" dy="1.25em">70 m boundary</tspan></text>
          </svg>
          <figcaption className="mt-3 text-[0.9375rem] text-white/75">Drawn to scale, seen from above. Each grid square is 25&nbsp;m.</figcaption>
        </figure>
      </div>
    </section>
  );
}
