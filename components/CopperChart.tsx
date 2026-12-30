"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { coveredRanges, lastDays, longDate, ranges, rupees, shortDate, type Day } from "@/lib/copper";
import { MetalChartsCredit } from "./ui";

const H = 300, TOP = 48, BOTTOM = 52, PAD_R = 6;
const STEPS = [1, 2, 2.5, 5].flatMap((s) => [1, 10, 100, 1000].map((m) => s * m)).sort((a, b) => a - b);

/** Four round gridline values from just below the lowest rate to just above the highest. */
function gridlines(min: number, max: number) {
  const step = STEPS.find((s) => Math.floor(min / s) * s + 3 * s >= max) ?? STEPS.at(-1)!;
  const lo = Math.floor(min / step) * step;
  return [0, 1, 2, 3].map((i) => lo + i * step);
}

type Box = { x0: number; x1: number; y0: number; y1: number };
/** Width of 12px chart text: a safe overestimate per character, so the check never lets a label touch. */
const textWidth = (t: string, bold = false) => t.length * (bold ? 7 : 6.6);
const overlaps = (a: Box, b: Box) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

/** The first spot near the point where the label touches no gridline, no part of the line and no other label. */
function placeLabel(px: number, py: number, text: string, below: boolean, plot: Box, gridYs: number[], line: [number, number][], taken: Box[]) {
  const wd = textWidth(text, true);
  const near = below ? [20, 32, 44, -11, -23] : [-11, -23, -35, 20, 32];
  const spots = near.flatMap((dy) => ([["middle", 0], ["start", 7], ["end", -7]] as const).map(([anchor, dx]) => ({ x: px + dx, y: py + dy, anchor })));
  // Last resort: the clear band above the top gridline or below the bottom one.
  spots.push({ x: px, y: below ? Math.max(...gridYs) + 17 : Math.min(...gridYs) - 8, anchor: "middle" });
  const boxOf = (s: (typeof spots)[number]) => { const x0 = s.anchor === "start" ? s.x : s.anchor === "end" ? s.x - wd : s.x - wd / 2; return { x0, x1: x0 + wd, y0: s.y - 10, y1: s.y + 3 }; };
  const clear = (b: Box) => {
    if (b.x0 < plot.x0 || b.x1 > plot.x1 || b.y0 < plot.y0 || b.y1 > plot.y1) return false;
    if (gridYs.some((gy) => gy >= b.y0 - 2 && gy <= b.y1 + 2) || taken.some((t) => overlaps(t, b))) return false;
    const pad = { x0: b.x0 - 3, x1: b.x1 + 3, y0: b.y0 - 3, y1: b.y1 + 3 };
    return !line.some(([x1, y1], i) => {
      const [x2, y2] = line[i + 1] ?? [x1, y1], steps = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 2));
      for (let k = 0; k <= steps; k++) { const t = k / steps, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; if (x >= pad.x0 && x <= pad.x1 && y >= pad.y0 && y <= pad.y1) return true; }
      return false;
    });
  };
  const s = spots.find((c) => clear(boxOf(c))) ?? spots.at(-1)!;
  return { ...s, box: boxOf(s) };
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
  // The gridline values sit in their own gutter on the left, so the line never reaches them.
  const padL = Math.ceil(Math.max(...grid.map((g) => textWidth(rupees(g))))) + 10;
  const plotW = w - padL - PAD_R;
  const x = (i: number) => padL + (n < 2 ? plotW / 2 : (i / (n - 1)) * plotW);
  const y = (r: number) => TOP + (1 - (r - grid[0]) / (grid[3] - grid[0])) * (H - TOP - BOTTOM);
  const xy = points.map((p, i): [number, number] => [x(i), y(p.rate)]);
  const line = xy.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join("");
  const plot = { x0: padL, x1: w, y0: TOP - 20, y1: H - BOTTOM + 24 };
  const gridYs = grid.map(y);
  const hiLabel = n > 1 ? placeLabel(x(iHi), y(hi), `High ${rupees(hi)}`, false, plot, gridYs, xy, []) : null;
  const loLabel = n > 1 ? placeLabel(x(iLo), y(lo), `Low ${rupees(lo)}`, true, plot, gridYs, xy, hiLabel ? [hiLabel.box] : []) : null;
  const ticks = n < 5 ? points.map((_, i) => i) : [0, 1, 2, 3, 4].map((k) => Math.round((k * (n - 1)) / 4));
  const anchor = (px: number) => (px < padL + 40 ? "start" : px > w - 40 ? "end" : "middle");
  const last = points.at(-1)!;
  const title = `Copper rate, last ${range.title}`;
  const summary = `${title}. Latest ${rupees(last.rate)} per kg on ${longDate(last.date)}. Highest ${rupees(hi)}, lowest ${rupees(lo)}.`;

  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const left = e.currentTarget.getBoundingClientRect().left;
    setKeyed(false);
    setActive(n < 2 ? 0 : Math.min(n - 1, Math.max(0, Math.round(((e.clientX - left - padL) / plotW) * (n - 1)))));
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
              <line x1={padL} x2={w} y1={y(g)} y2={y(g)} stroke="#c9ced5" strokeWidth={1} shapeRendering="crispEdges" />
              <text x={padL - 10} y={y(g) + 4} textAnchor="end" className="fill-muted">{rupees(g)}</text>
            </g>
          ))}
          {ticks.map((i) => <text key={i} x={x(i)} y={H - 8} textAnchor={anchor(x(i))} className="fill-muted">{shortDate(points[i].date)}</text>)}
          {/* Draws once in 0.6 s (line-draw in globals.css); the reduced-motion rule there makes it instant. */}
          <path d={line} fill="none" stroke="#b4562a" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" className="animate-[line-draw_600ms_var(--ease)_both]" />
          {hiLabel && loLabel && ([[iHi, hi, "High", hiLabel], [iLo, lo, "Low", loLabel]] as const).map(([i, r, label, at]) => (
            <g key={label}>
              <circle cx={x(i)} cy={y(r)} r={3} className="fill-ink" />
              <text x={at.x} y={at.y} textAnchor={at.anchor} className="fill-ink font-semibold">{label} {rupees(r)}</text>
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
      <p className="mt-4"><MetalChartsCredit /></p>
    </div>
  );
}
