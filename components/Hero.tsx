"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { catalogues, site } from "@/lib/site";
import { SPRING, slow } from "@/lib/motion";
import { LOADER_SECONDS } from "./Loader";
import { Logo } from "./Logo";
import { Button } from "./ui";

export function Hero() {
  // The products rise into place once, after the loader if there is one.
  const [delay, setDelay] = useState<number | null>(null);
  useEffect(() => { setDelay(document.documentElement.dataset.seen ? 0 : LOADER_SECONDS); }, []);

  // Desktop with a mouse: the products follow the pointer by up to 8px and drift down a little as the page scrolls.
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [desk, setDesk] = useState(false);
  useEffect(() => {
    const q = matchMedia("(min-width: 64rem) and (pointer: fine)");
    const on = () => setDesk(q.matches && !reduce);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, [reduce]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, SPRING), sy = useSpring(my, SPRING);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const y = useTransform(() => sy.get() + drift.get());
  const follow = (e: MouseEvent) => {
    if (!desk) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 16);
  };
  const headline = "Earthing and lightning protection".split(" ");

  return (
    <section ref={section} className="relative isolate overflow-hidden bg-[#e9ebee]" onMouseMove={follow} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      {/* Soft studio light behind the products */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_72%_38%,#fbfcfc_0%,#eff1f3_46%,#e4e7ea_100%)]" />
      <div className="wrap relative lg:h-[clamp(37rem,calc(100svh-4.75rem),51.25rem)]">
        <div className="relative z-10 pt-12 sm:pt-16 lg:flex lg:h-[calc(100%-7.25rem)] lg:w-[57%] lg:flex-col lg:justify-center lg:pt-0">
          <h1 className="text-[clamp(3.1rem,1.4rem+7.4vw,4.6rem)] leading-[.94] tracking-[-0.022em] lg:text-[clamp(4.2rem,6.5vw,6.1rem)]">{headline.map((w, i) => <span key={w}>{i > 0 && " "}<span className="hero-word" style={{ "--i": i } as React.CSSProperties}><span>{w}</span></span></span>)}</h1>
          <p className="mt-6 max-w-[42ch] text-[1.1875rem] leading-normal text-[#454b57]">Ash® electrodes, Ash Stormflash arresters and every clamp and joint between them.</p>
          <p className="mt-4 flex items-center gap-3 font-medium text-[#454b57]"><Logo className="h-8 w-auto flex-none text-red" />Made in Ghaziabad since {site.since}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/products">See all products</Button>
            <a href={catalogues[0].file} download className="flex items-center gap-2.5 font-semibold underline decoration-2 underline-offset-[6px] hover:no-underline"><Download aria-hidden className="size-5" />{catalogues[0].name} catalogue (PDF)</a>
          </div>
        </div>
        <motion.div className="pointer-events-none relative -mx-3 mt-8 lg:absolute lg:bottom-[7.25rem] lg:right-[clamp(1.125rem,3.4vw,3rem)] lg:mx-0 lg:mt-0 lg:h-[calc(100%-9.5rem)]" initial={{ y: 70 }} animate={{ y: delay === null ? 70 : 0 }} transition={{ ...slow, delay: delay ?? 0 }}>
          <motion.div className="lg:h-full" style={desk ? { x, y } : undefined}>
            <Image src="/img/hero/products.webp" alt="Ash G.I. and copper earthing electrodes with an Ash Stormflash 60 lightning arrester" width={1152} height={1365} priority sizes="(min-width:1024px) 48vw, 100vw" className="h-[25rem] w-full object-cover object-top sm:h-[32rem] lg:h-full lg:w-auto lg:max-w-none" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
