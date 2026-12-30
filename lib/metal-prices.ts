import "server-only";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import type { Day } from "./copper";

/** Our copper rate (whole rupees per kg, the only price that leaves the server) and the G.I. rate when it is current. */
export type MetalPrices = { days: Day[]; gi: { rate: number; date: string } | null };

const DAY = 86_400_000;
const DEV_FILE = path.join(process.cwd(), ".metal-prices.dev.json");

const ymd = (t: number) => new Date(t).toISOString().slice(0, 10);
const time = (date: string) => Date.parse(`${date}T00:00:00Z`);
const isWeekday = (date: string) => ![0, 6].includes(new Date(time(date)).getUTCDay());
/** The date itself if it is a weekday, else the Friday before. */
const toFriday = (t: number) => { const d = new Date(t).getUTCDay(); return ymd(t - (d === 6 ? 1 : d === 0 ? 2 : 0) * DAY); };

/** The previous day's price is published at 00:05 GMT, so the latest complete day is now minus 24 h 10 min. */
export const endDate = (now = Date.now()) => toFriday(now - (24 * 60 + 10) * 60_000);
const previousWorkingDay = (date: string) => toFriday(time(date) - DAY);

type Answer = { success?: boolean; currency?: string; unit?: string; data?: { timestamp?: string | number; close?: number }[] };

/** A bar's timestamp (ISO text, or seconds or milliseconds) as its UTC date. */
const barDate = (t: string | number | undefined) => {
  const ms = typeof t === "number" ? (t < 1e12 ? t * 1000 : t) : Date.parse(t ?? "");
  return Number.isFinite(ms) ? ymd(ms) : "";
};

/** World rate in rupees per kg (MetalCharts close, already INR per kg), by date. Throws on any failure, so nothing failed is ever cached. One call, no retry: 401, 403 and 429 fail like any other. */
async function fetchWorld(end: string): Promise<[string, number][]> {
  if (cacheOnly.has(end)) throw new Error(`no cached rate for ${end}`);
  const key = process.env.METALCHARTS_API_KEY;
  if (!key) throw new Error("METALCHARTS_API_KEY is not set");
  const res = await fetch("https://api.metalcharts.org/v1/history/HG?range=1M&interval=1d&currency=INR&unit=kg", { headers: { Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(15_000) });
  console.info(`[metal-prices] MetalCharts called for ${end}: HTTP ${res.status}`);
  const body = (await res.json().catch(() => null)) as Answer | null;
  // success: false can come with HTTP 200.
  if (!res.ok || body?.success !== true || !Array.isArray(body.data)) throw new Error(`MetalCharts answered HTTP ${res.status}, success ${body?.success}`);
  if (body.currency !== "INR" || body.unit !== "kg") throw new Error(`MetalCharts answered in ${body.currency} per ${body.unit}`);
  // The newest bar can still be forming: only bars dated on or before end_date.
  const world = body.data
    .map((b): [string, number] => [barDate(b.timestamp), Number(b.close)])
    .filter(([date, w]) => date && date <= end && isWeekday(date) && Number.isFinite(w) && w > 0)
    .sort(([a], [b]) => a.localeCompare(b));
  if (!world.length) throw new Error("MetalCharts answer has no copper rate");
  return world;
}

/** Dates read from the cache without calling: the fallback must not repeat a call that has just failed. */
const cacheOnly = new Set<string>();
/** Renders running at the same time in one server share one call. */
const inflight = new Map<string, Promise<[string, number][]>>();

/** At most one successful call per end date: cached under the date with no expiry. In development, the first real answer is kept in a gitignored file. */
function world(end: string) {
  let p = inflight.get(end);
  if (!p) inflight.set(end, (p = load(end).finally(() => inflight.delete(end))));
  return p;
}

async function load(end: string) {
  if (process.env.NODE_ENV === "development") {
    try { return JSON.parse(await readFile(DEV_FILE, "utf8")) as [string, number][]; } catch {}
    const w = await fetchWorld(end);
    await writeFile(DEV_FILE, JSON.stringify(w));
    return w;
  }
  return unstable_cache(fetchWorld, ["metal-prices-metalcharts-v1"], { revalidate: false })(end);
}

function giRate(now: number) {
  const rate = Number(process.env.GI_RATE_PER_KG), date = process.env.GI_RATE_DATE ?? "";
  const t = /^\d{4}-\d{2}-\d{2}$/.test(date) ? time(date) : NaN;
  return rate > 0 && now - t <= 30 * DAY && t <= now ? { rate: Math.round(rate), date } : null;
}

/** Our rate for up to a year of working days, or null when there is none. Never throws. */
export const getMetalPrices = cache(async (): Promise<MetalPrices | null> => {
  const now = Date.now(), end = endDate(now);
  const multiplier = Number(process.env.COPPER_MULTIPLIER);
  if (!(multiplier > 0)) { console.error("[metal-prices] COPPER_MULTIPLIER is not set"); return null; }
  let series: [string, number][];
  try { series = await world(end); } catch (e) {
    console.error(`[metal-prices] ${end}: ${(e as Error).message}. Using the previous working day.`);
    const prev = previousWorkingDay(end);
    cacheOnly.add(prev);
    try { series = await world(prev); } catch (e2) { console.error(`[metal-prices] no rate: ${(e2 as Error).message}`); return null; } finally { cacheOnly.delete(prev); }
  }
  const days: Day[] = [];
  let last = 0;
  for (const [date, w] of series) {
    if (last && Math.abs(w / last - 1) > 0.15) { console.warn(`[metal-prices] ${date} ignored: moved ${(((w / last) - 1) * 100).toFixed(1)}% from the day before`); continue; }
    last = w;
    days.push({ date, rate: Math.round(w * multiplier) });
  }
  return days.length ? { days, gi: giRate(now) } : null;
});
