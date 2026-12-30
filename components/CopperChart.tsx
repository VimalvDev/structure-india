"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { coveredRanges, lastDays, longDate, ranges, rupees, shortDate, type Day } from "@/lib/copper";

const H = 300, TOP = 48, BOTTOM = 52, PAD_R = 6;
const STEPS = [1, 2, 2.5, 5].flatMap((s) => [1, 10, 100, 1000].map((m) => s * m)).sort((a, b) => a - b);

/** Four round gridline values from just below the lowest rate to just above the highest. */
function gridlines(min: number, max: number) {
  const step = STEPS.find((s) => Math.floor(min / s) * s + 3 * s >= max) ?? STEPS.at(-1)!;
  const lo = Math.floor(min / step) * step;
  return [0, 1, 2, 3].map((i) => lo + i * step);
}

/** Our copper rate as one line. Mouse, touch and arrow keys move a marker; the range buttons appear once the data reaches back far enough. */
export function CopperChart({ days }: { days: Day[] }) {
  const offered = coveredRanges(days);
  const [rangeId, setRangeId] = useState<string>((offered.findLast((r) => r.days <= 91) ?? ranges[0]).id);
  const range = ranges.find((r) => r.id === rangeId)!;
  const points = lastDays(days, range.days);
  const [active, setActive] = useState<number | null>(null);
  const [keyed, setKeyed] = useState(false);
  const [w, setW] = useState(640);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = points.length, rates = points.map((p) => p.rate);
  const hi = Math.max(...rates), lo = Math.min(...rates);
  const iHi = rates.indexOf(hi), iLo = rates.indexOf(lo);
  const grid = gridlines(lo, hi);
  const x = (i: number) => (n < 2 ? (w - PAD_R) / 2 : (i / (n - 1)) * (w - PAD_R));
  const y = (r: number) => TOP + (1 - (r - grid[0]) / (grid[3] - grid[0])) * (H - TOP - BOTTOM);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.rate).toFixed(1)}`).join("");
  const ticks = n < 5 ? points.map((_, i) => i) : [0, 1, 2, 3, 4].map((k) => Math.round((k * (n - 1)) / 4));
  const anchor = (px: number) => (px < 40 ? "start" : px > w - 40 ? "end" : "middle");
  const last = points.at(-1)!;
  const title = `Copper rate, last ${range.title}`;
  const summary = `${title}. Latest ${rupees(last.rate)} per kg on ${longDate(last.date)}. Highest ${rupees(hi)}, lowest ${rupees(lo)}.`;

  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const left = e.currentTarget.getBoundingClientRect().left;
    setKeyed(false);
    setActive(n < 2 ? 0 : Math.min(n - 1, Math.max(0, Math.round(((e.clientX - left) / (w - PAD_R)) * (n - 1)))));
  };
  const onKey = (e: KeyboardEvent) => {
    const at = active ?? n - 1;
    const next = ({ ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: n - 1 } as Record<string, number>)[e.key];
    if (e.key === "Escape") return setActive(null);
    if (next === undefined) return;
    e.preventDefault();
    setKeyed(true);
    setActive(Math.min(n - 1, Math.max(0, next)));
  };
  const a = active !== null && active < n ? active : null;
  const ax = a === null ? 0 : x(a);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <h2 className="text-h3">{title}</h2>
        {offered.length > 1 && (
          <div role="group" aria-label="Chart range" className="flex flex-wrap gap-1">
            {offered.map((r) => <button key={r.id} type="button" aria-pressed={r.id === rangeId} onClick={() => { setRangeId(r.id); setActive(null); }} className={`min-h-11 px-3 text-base font-medium transition-colors ${r.id === rangeId ? "bg-ink text-white" : "hover:bg-steel"}`}>{r.label}</button>)}
          </div>
        )}
      </div>
      <div
        ref={box}
        role="img"
        aria-label={summary}
        tabIndex={0}
        className="relative mt-6 touch-pan-y select-none outline-offset-4"
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive(null); }}
        onKeyDown={onKey}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { setKeyed(true); setActive(n - 1); } }}
        onBlur={() => setActive(null)}
      >
        <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} aria-hidden="true" className="block max-w-full overflow-visible text-[12px] tabular-nums">
          {grid.map((g) => (
            <g key={g}>
              <line x1={0} x2={w} y1={y(g)} y2={y(g)} stroke="#c9ced5" strokeWidth={1} shapeRendering="crispEdges" />
            </g>
          ))}
          {ticks.map((i) => <text key={i} x={x(i)} y={H - 8} textAnchor={anchor(x(i))} className="fill-muted">{shortDate(points[i].date)}</text>)}
          {/* Draws once in 0.6 s (line-draw in globals.css); the reduced-motion rule there makes it instant. */}
          <path d={line} fill="none" stroke="#b4562a" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" className="animate-[line-draw_600ms_var(--ease)_both]" />
          {/* Gridline values on top of the line, with a halo in the panel colour. */}
          {grid.map((g) => <text key={g} x={0} y={y(g) - 6} className="fill-muted" stroke="#eef0f2" strokeWidth={4} paintOrder="stroke">{rupees(g)}</text>)}
          {n > 1 && [[iHi, hi, "High", -10], [iLo, lo, "Low", 20]].map(([i, r, label, dy]) => (
            <g key={label}>
              <circle cx={x(i as number)} cy={y(r as number)} r={3} className="fill-ink" />
              <text x={x(i as number)} y={y(r as number) + (dy as number)} textAnchor={anchor(x(i as number))} className="fill-ink font-semibold" stroke="#eef0f2" strokeWidth={4} paintOrder="stroke">{label} {rupees(r as number)}</text>
            </g>
          ))}
          {a !== null && (
            <g>
              <line x1={ax} x2={ax} y1={TOP - 8} y2={H - BOTTOM + 6} stroke="#20232c" strokeWidth={1} shapeRendering="crispEdges" />
              <circle cx={ax} cy={y(points[a].rate)} r={4.5} fill="#b4562a" stroke="#fff" strokeWidth={2} />
            </g>
          )}
        </svg>
        {a !== null && (
          <div aria-hidden="true" className="pointer-events-none absolute top-0 whitespace-nowrap bg-ink px-2.5 py-1 text-[0.9375rem] leading-snug text-white tabular-nums" style={{ left: Math.min(Math.max(ax, 70), w - 70), translate: "-50% 0" }}>
            {shortDate(points[a].date)} {points[a].date.slice(0, 4)}: <span className="font-semibold">{rupees(points[a].rate)}</span>
          </div>
        )}
      </div>
      <p aria-live="polite" className="sr-only">{keyed && a !== null ? `${longDate(points[a].date)}, ${rupees(points[a].rate)} per kg` : ""}</p>
      <p className="mt-4 text-[0.9375rem] text-muted">Copper market data by <a href="https://metalcharts.org" className="font-medium text-ink underline underline-offset-4 hover:no-underline">MetalCharts</a></p>
    </div>
  );
}
