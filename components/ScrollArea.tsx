"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Wide tables on narrow screens: keyboard-scrollable, with a fade on the right edge while more columns remain. */
export function ScrollArea({ labelledBy, children }: { labelledBy: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    on();
    el.addEventListener("scroll", on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", on); ro.disconnect(); };
  }, []);
  return <div ref={ref} tabIndex={0} role="region" aria-labelledby={labelledBy} data-more={more || undefined} className="scroll-area overflow-x-auto">{children}</div>;
}
