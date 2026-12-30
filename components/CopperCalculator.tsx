"use client";

import { useId, useState } from "react";
import { kgPerMetre, rupees } from "@/lib/copper";

/** A positive number from what was typed (a comma counts as the decimal point), else null. */
const num = (s: string) => { const v = Number(s.trim().replace(",", ".")); return s.trim() && Number.isFinite(v) && v > 0 ? v : null; };

/** Weight and material value of a copper strip or round conductor, live as the person types. */
export function CopperCalculator({ rate }: { rate: number }) {
  const id = useId();
  const [shape, setShape] = useState<"flat" | "round">("flat");
  const [v, setV] = useState({ width: "25", thickness: "6", diameter: "10", length: "10" });
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const [wd, th, dia, len] = [num(v.width), num(v.thickness), num(v.diameter), num(v.length)];
  const mm2 = shape === "flat" ? (wd && th ? wd * th : null) : dia ? (Math.PI * dia * dia) / 4 : null;
  const kg = mm2 && len ? kgPerMetre(mm2) * len : null;

  const field = (k: keyof typeof v, label: string) => (
    <div>
      <label htmlFor={`${id}-${k}`} className="block font-medium">{label}</label>
      <input id={`${id}-${k}`} name={k} type="text" inputMode="decimal" autoComplete="off" className="field mt-2 tabular-nums" value={v[k]} onChange={set(k)} />
    </div>
  );

  return (
    <div>
      <h2 className="text-h3">Work out another size</h2>
      <fieldset className="mt-6">
        <legend className="font-medium">Shape</legend>
        <div className="mt-2 grid grid-cols-2 gap-px border border-line bg-line">
          {([["flat", "Flat strip"], ["round", "Round conductor"]] as const).map(([s, label]) => (
            <label key={s} className={`flex min-h-12 cursor-pointer items-center justify-center px-3 text-center font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 ${shape === s ? "bg-ink text-white" : "bg-white hover:bg-mist"}`}>
              <input type="radio" name={`${id}-shape`} value={s} checked={shape === s} onChange={() => setShape(s)} className="sr-only" />{label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {shape === "flat" ? <>{field("width", "Width (mm)")}{field("thickness", "Thickness (mm)")}</> : <div className="sm:col-span-2">{field("diameter", "Diameter (mm)")}</div>}
        {field("length", "Length (m)")}
      </div>
      <output htmlFor={`${id}-width ${id}-thickness ${id}-diameter ${id}-length`} aria-live="polite" className="mt-6 grid grid-cols-2 border-y border-line">
        <span className="py-4 pr-4"><span className="block text-muted">Weight</span><span className="mt-1 block font-display text-2xl font-semibold tabular-nums">{kg ? `${kg.toLocaleString("en-IN", { maximumFractionDigits: 3 })} kg` : "\u00a0"}</span></span>
        <span className="border-l border-line py-4 pl-4"><span className="block text-muted">Material value</span><span className="mt-1 block font-display text-2xl font-semibold tabular-nums">{kg ? rupees(kg * rate) : "\u00a0"}</span></span>
      </output>
      <p className="mt-4 text-[0.9375rem] text-muted">Material value only. GST, making and delivery extra.</p>
    </div>
  );
}
