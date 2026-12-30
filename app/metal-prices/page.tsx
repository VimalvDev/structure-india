import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { Metadata } from "next";
import { CopperCalculator } from "@/components/CopperCalculator";
import { CopperChart } from "@/components/CopperChart";
import { RateDate } from "@/components/TodayRate";
import { PageTransition } from "@/components/PageTransition";
import { Button, ContactBand, PageHead } from "@/components/ui";
import { indiaToday, isStale, kgPerMetre, lastDays, longDate, percent, rupees, signedPercent, signedRupees, type Day } from "@/lib/copper";
import { getMetalPrices } from "@/lib/metal-prices";
import { site } from "@/lib/site";

// Picks up the next day's rate within the hour; each day's data is fetched once (lib/metal-prices.ts).
export const revalidate = 3600;

export const metadata: Metadata = { alternates: { canonical: "/metal-prices" }, title: "Copper rate per kg, updated daily", description: "Structure India's copper rate per kg in Indian rupees, updated every morning. Price chart, strip value by size and weight calculator." };

const strips: [size: string, mm2: number][] = [["25 × 3 mm", 75], ["25 × 6 mm", 150], ["50 × 6 mm", 300]];

export default async function MetalPrices() {
  const data = await getMetalPrices();
  const days = data?.days ?? [];
  const today = days.at(-1), before = days.at(-2);

  return (
    <PageTransition>
      <PageHead title="Metal price index" text="The Structure India copper rate per kilogram, in Indian rupees. Updated every morning with the previous day's closing price." crumb={[["Products", "/products"], ["Metal price index"]]} art="rods" />

      {today ? <Index days={days} gi={data!.gi} today={today} before={before} /> : (
        <section className="wrap section"><p className="max-w-[46ch] font-display text-h3 font-semibold">The rate is being updated. Call <a href={site.mobile.href} className="link whitespace-nowrap">{site.mobile.label}</a> for today&apos;s rate.</p></section>
      )}

      <section className="border-t border-line"><div className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2>How this rate is worked out</h2>
        <div className="max-w-[62ch] space-y-4 text-lg"><p>We take the previous day&apos;s closing price of copper on the international market, convert it to rupees at that day&apos;s exchange rate, and add our import, conversion and supply margin. The result is our own material rate. It is not an MCX or LME price.</p><p className="text-muted">The rate is for guidance. Strip, plate, rod and busbar are priced by size, quantity and place of delivery, and the price in our written quotation is final.</p></div>
      </div></section>

      <ContactBand title="Need copper or G.I. strip?" text="Send the size, the length in metres and the place of delivery. We will reply with a written quotation." cta="Ask for a quotation" />
    </PageTransition>
  );
}


function Index({ days, gi, today, before }: { days: Day[]; gi: { rate: number; date: string } | null; today: Day; before?: Day }) {
  const change = before ? today.rate - before.rate : 0;
  const Icon = change > 0 ? ArrowUp : change < 0 ? ArrowDown : Minus;
  // The same points as the chart's 30-day line: first to last point on it.
  const month = lastDays(days, 30), monthRates = month.map((d) => d.rate);
  const monthChange = month.at(-1)!.rate - month[0].rate;
  const figures: [string, string, string?][] = [
    ["30-day high", rupees(Math.max(...monthRates))],
    ["30-day low", rupees(Math.min(...monthRates))],
    ["30-day average", rupees(monthRates.reduce((s, r) => s + r, 0) / monthRates.length)],
    ["Change in 30 days", signedRupees(monthChange), signedPercent((monthChange / month[0].rate) * 100, monthChange)],
  ];
  const ten = days.slice(-11);

  return (
    <>
      <section className="wrap pt-(--section)">
        <div className="grid gap-x-12 gap-y-10 bg-mist p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-5">
            <p className="text-lg font-semibold">Copper</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3"><span className="font-display text-[clamp(4rem,2.6rem+5.6vw,7rem)] font-semibold leading-none tracking-[-0.035em] tabular-nums">{rupees(today.rate)}</span><span className="text-xl font-medium">per kg</span></p>
            <RateDate date={today.date} staleAtRender={isStale(today.date, indiaToday())} />
            <p className="mt-2 flex items-start gap-2 text-muted"><Icon aria-hidden className="mt-1 size-[1.1rem] flex-none text-ink" strokeWidth={2.25} />{!before || change === 0 ? "Same as the previous rate" : `${rupees(Math.abs(change))} ${change > 0 ? "higher" : "lower"} than the previous rate (${percent((change / before.rate) * 100)})`}</p>
            <p className="mt-6 text-[0.9375rem] text-muted">GST, making and delivery extra</p>
            <Button href="/contact" className="mt-6">Ask for a quotation</Button>
          </div>
          <div className="min-w-0 lg:col-span-7"><CopperChart days={days} /></div>
        </div>

        <ul className="grid grid-cols-2 border-b border-line md:grid-cols-4 [&>li]:border-t [&>li]:border-line [&>li]:px-5 [&>li]:py-5 max-md:[&>li:nth-child(even)]:border-l max-md:[&>li:nth-child(odd)]:pl-0 md:[&>li:first-child]:pl-0 md:[&>li:not(:first-child)]:border-l">
          {figures.map(([k, v, p]) => <li key={k}><span className="block text-muted">{k}</span><span className="mt-1 block font-display text-2xl font-semibold tabular-nums">{v}{p && <span className="ml-2 text-base font-medium text-muted">{p}</span>}</span></li>)}
        </ul>
        {gi && <p className="flex flex-wrap items-baseline gap-x-8 gap-y-1 border-b border-line py-5"><span className="font-semibold">G.I. strip</span><span className="font-display text-2xl font-semibold tabular-nums">{rupees(gi.rate)} <span className="font-sans text-base font-medium">per kg</span></span><span className="text-muted">Rate set on {longDate(gi.date)}</span></p>}
      </section>

      <section className="wrap section grid items-start gap-x-16 gap-y-14 lg:grid-cols-2">
        <div>
          <h2 id="strip-sizes" className="text-h3">Copper strip by size</h2>
          <table aria-labelledby="strip-sizes" className="spec mt-6 [&_thead_th]:whitespace-normal">
            <thead><tr><th scope="col">Size</th><th scope="col">Weight per metre</th><th scope="col">Material value per metre</th></tr></thead>
            <tbody>{strips.map(([size, mm2]) => <tr key={size}><th scope="row" className="whitespace-nowrap">{size}</th><td>{kgPerMetre(mm2).toFixed(3)} kg</td><td>{rupees(kgPerMetre(mm2) * today.rate)}</td></tr>)}</tbody>
          </table>
        </div>
        <CopperCalculator rate={today.rate} />
      </section>

      <section className="border-t border-line"><div className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 id="last-ten">Last 10 working days</h2>
        <table aria-labelledby="last-ten" className="spec">
          <thead><tr><th scope="col">Date</th><th scope="col">Rate per kg</th><th scope="col">Change</th></tr></thead>
          <tbody>{ten.slice(1).reverse().map((d, i, list) => { const prev = list[i + 1] ?? ten[0]; return <tr key={d.date}><th scope="row" className="font-normal">{longDate(d.date)}</th><td className="font-semibold">{rupees(d.rate)}</td><td className="text-muted">{signedRupees(d.rate - prev.rate)}</td></tr>; })}</tbody>
        </table>
      </div></section>
    </>
  );
}
