"use client";

import { useEffect, useState } from "react";
import { indiaToday, isStale, longDate, rupees } from "@/lib/copper";

/** Today's date in India, read in the browser after load: the page is cached, so the server cannot know it. Null until then. */
function useIndiaToday() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(indiaToday(new Date())), []);
  return today;
}

/** The two lines under the big rate. staleAtRender: the data was over 5 days old when the page was rendered; the browser checks again. */
export function RateDate({ date, staleAtRender }: { date: string; staleAtRender: boolean }) {
  const today = useIndiaToday();
  if (today ? isStale(date, today) : staleAtRender) return <p className="mt-5 text-lg">Rate based on the closing price of {longDate(date)}</p>;
  return (
    <>
      {/* Until the date is known, the longest date holds its place invisibly, so nothing moves when it appears. */}
      <p className="mt-5 text-lg">Today&apos;s rate<span className={today ? undefined : "invisible"}>, {today ? longDate(today) : "30 September 2026"}</span></p>
      <p className="mt-1 text-[0.9375rem] text-muted">Based on the latest closing price of copper</p>
    </>
  );
}

/** The rate on the home page line, without "today" once the data is over 5 days old. */
export function HomeRate({ date, rate, staleAtRender }: { date: string; rate: number; staleAtRender: boolean }) {
  const today = useIndiaToday();
  const price = <span className="font-semibold tabular-nums">{rupees(rate)} per kg</span>;
  const stale = today ? isStale(date, today) : staleAtRender;
  return stale ? <span>Rate based on the closing price of {longDate(date)}: {price}</span> : <span>Today&apos;s copper rate: {price}</span>;
}
