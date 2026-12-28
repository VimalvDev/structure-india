"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { orderSteps } from "@/lib/site";
import { useReveal } from "./useReveal";

/** A line draws from step 1 to step 4 as the page scrolls, never back, and each number turns red as the line reaches it. */
export function OrderSteps() {
  const [list, phase] = useReveal<HTMLOListElement>();
  const armed = phase !== "static";
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 85%", "end 70%"] });
  const drawn = useMotionValue(0);
  const [reached, setReached] = useState(0);
  const most = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!armed || v <= most.current) return;
    most.current = v;
    drawn.set(v);
    setReached(Math.min(orderSteps.length, Math.floor(v * orderSteps.length) + 1));
  });
  const line = "pointer-events-none absolute bg-ink";

  return (
    <ol ref={list} className="relative mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {/* Across on wide screens, down on phones. Hidden on tablets, where the steps sit two by two. */}
      <motion.span aria-hidden="true" className={`${line} left-0 top-0 hidden h-0.5 w-full origin-left lg:block`} style={{ scaleX: armed ? drawn : 0 }} />
      <motion.span aria-hidden="true" className={`${line} -left-3 top-0 h-full w-0.5 origin-top sm:hidden`} style={{ scaleY: armed ? drawn : 0 }} />
      {orderSteps.map((s, i) => (
        <li key={s.name} className={`grid grid-cols-[auto_1fr] gap-x-4 border-t-2 pt-4 ${armed ? "border-[#c9ced5]" : "border-ink"}`}>
          <span className={`text-[2.6rem] font-semibold leading-[.9] transition-colors duration-280 [font-stretch:80%] ${armed && i >= reached ? "text-[#9aa1ac]" : "text-red"}`}>{i + 1}</span>
          <div><h3>{s.name}</h3><p className="mt-2 text-muted">{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
