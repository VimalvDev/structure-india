"use client";

import { useEffect, useRef, useState } from "react";

/**
 * For animations that run once, when a section is first seen.
 * "static" on the server, before hydration, without JavaScript, for reduced motion, and when the element is already
 * on screen at load: show the final state. "armed": still below the screen, so it may be hidden. "play": now seen.
 */
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<"static" | "armed" | "play">("static");
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    setPhase("armed");
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPhase("play"); io.disconnect(); } }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, phase] as const;
}
