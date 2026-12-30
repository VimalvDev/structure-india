/** Shared by the metal price page and its client components. Only our final rate ever reaches this file. */
export type Day = { date: string; rate: number };

const DAY = 86_400_000;
export const time = (date: string) => Date.parse(`${date}T00:00:00Z`);

/** Whole rupees in Indian grouping: ₹1,20,800. */
export const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
/** +₹8, −₹8 or ₹0. */
export const signedRupees = (n: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${rupees(Math.abs(n))}`;
export const longDate = (date: string) => new Date(time(date)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const shortDate = (date: string) => new Date(time(date)).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
export const percent = (n: number) => `${Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`;
/** +0.7%, −0.7% or 0.0%: the same sign as signedRupees for the same change. */
export const signedPercent = (n: number, sign: number) => `${sign > 0 ? "+" : sign < 0 ? "−" : ""}${percent(n)}`;

/** Today's date in India (Asia/Kolkata) as YYYY-MM-DD. */
export const indiaToday = (now: number | Date = Date.now()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
/** More than 5 days between the data and today in India: the rate must not be called today's rate. */
export const isStale = (date: string, today: string) => time(today) - time(date) > 5 * DAY;

/** Copper, 8.96 g per cubic cm: kg in one metre of a cross-section given in mm². */
export const kgPerMetre = (mm2: number) => (mm2 * 8.96) / 1000;

/** The days in the last n calendar days up to the latest one. */
export const lastDays = (days: Day[], n: number) => days.filter((d) => time(d.date) > time(days.at(-1)!.date) - n * DAY);

/** Chart ranges. A range is offered only when the data reaches back that far (4 days of slack for weekends and holidays). */
export const ranges = [
  { id: "1M", label: "1 month", title: "30 days", days: 30 },
  { id: "3M", label: "3 months", title: "3 months", days: 91 },
  { id: "6M", label: "6 months", title: "6 months", days: 182 },
  { id: "1Y", label: "1 year", title: "1 year", days: 365 },
] as const;
export const coveredRanges = (days: Day[]) => ranges.filter((r) => time(days[0].date) <= time(days.at(-1)!.date) - (r.days - 4) * DAY);
