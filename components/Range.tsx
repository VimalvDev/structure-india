"use client";

import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { accessories, byCategory, categories, image, productBySlug, type CategoryId } from "@/lib/products";
import { base, fast } from "@/lib/motion";
import { ProductPicture, ProductTile, Tile } from "./ui";

const panel = {
  enter: (dir: number) => ({ opacity: 0, x: 24 * dir }),
  show: { opacity: 1, x: 0 },
  leave: { opacity: 0, transition: fast },
};

/** Product groups as tabs along the bottom edge of the hero, with the group's items underneath. */
export function Range() {
  const [tab, setTabId] = useState<CategoryId>("earthing");
  const [dir, setDir] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const from = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const group = categories.find((c) => c.id === tab)!;
  // The new panel comes in from the side of the chosen tab, and the height eases to the new panel's.
  const setTab = (id: CategoryId) => {
    if (id === tab) return;
    setDir(categories.findIndex((c) => c.id === id) > categories.indexOf(group) ? 1 : -1);
    from.current = box.current?.offsetHeight ?? null;
    setTabId(id);
  };
  // After a click, bring the group's heading into view if it is off screen or so low that its products are below the fold.
  const reveal = (id: CategoryId) => requestAnimationFrame(() => {
    const h = box.current?.querySelector(`[data-tab="${id}"] h2`);
    if (!h) return;
    const top = (document.querySelector(".site-header") as HTMLElement | null)?.offsetHeight ?? 0;
    const y = h.getBoundingClientRect().top;
    if (y >= top && y <= innerHeight * 0.6) return;
    window.scrollTo({ top: scrollY + y - top - 24, behavior: reduce ? "auto" : "smooth" });
  });
  useLayoutEffect(() => {
    const el = box.current, h0 = from.current;
    from.current = null;
    if (!el || h0 === null) return;
    el.style.height = "";
    const h1 = el.offsetHeight;
    if (reduce || h0 === h1) return;
    el.style.overflow = "hidden";
    const a = animate(el, { height: [h0, h1] }, base);
    a.then(() => { el.style.height = ""; el.style.overflow = ""; });
    return () => a.stop();
  }, [tab, reduce]);
  const onKey = (e: KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + categories.length) % categories.length;
    setTab(categories[n].id);
    tabs.current[n]?.focus();
  };
  const electrode = productBySlug("chemical-earthing-electrode")!, kit = productBySlug("mobile-earthing-kit")!;

  return (
    <section aria-label="Products" className="relative z-20 lg:-mt-[7.25rem]">
      <div className="wrap max-lg:px-0">
        <div role="tablist" aria-label="Product groups" className="grid grid-cols-3 bg-steel">
          {categories.map((c, i) => {
            const on = c.id === tab;
            return (
              <button key={c.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${c.id}`} aria-selected={on} aria-controls="range-panel" tabIndex={on ? 0 : -1} onClick={() => { setTab(c.id); reveal(c.id); }} onKeyDown={(e) => onKey(e, i)}
                className={`relative flex min-h-[4.75rem] items-center px-3 py-3 text-left outline-offset-[-5px] sm:px-5 lg:h-[7.25rem] lg:pl-[9.25rem] lg:pr-6 ${on ? "bg-white" : "border-l border-white bg-[#d3d8de] first:border-0 hover:bg-[#c8ced5]"}`}>
                {on && <motion.span layoutId="range-tab" className="absolute inset-x-0 top-0 h-1.5 bg-red" />}
                <Image src={image(c.image)} alt="" width={400} height={400} priority className={`pointer-events-none absolute bottom-0 hidden w-auto max-w-none lg:block ${{ earthing: "left-[.35rem] h-[9.6rem]", lightning: "left-0 h-[9.4rem]", accessories: "left-[.4rem] h-[8.4rem]" }[c.id]}`} />
                <span>
                  <span className="block font-display text-base font-semibold leading-[1.15] sm:text-lg lg:text-h3">{c.short}</span>
                  <span className="mt-1.5 hidden text-[0.9375rem] leading-snug text-muted xl:block">{c.list}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="wrap pb-(--section) pt-10 lg:pt-14">
        <div ref={box} className="relative">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div key={tab} data-tab={tab} id="range-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} custom={dir} variants={panel} initial="enter" animate="show" exit="leave">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
              <h2 className="max-w-[24ch]">{group.name}</h2>
              <Link href={`/products#${tab}`} className="link">All products</Link>
            </div>
            {tab === "earthing" && (
              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-9 max-sm:gap-x-4 lg:grid-cols-12">
                <Link href={`/products/${electrode.slug}`} className="group grid grid-cols-[38%_1fr] col-span-2 overflow-hidden bg-mist sm:grid-cols-[42%_1fr] lg:col-span-6 lg:row-span-2">
                  <ProductPicture name={`product-${electrode.slug}`}><span className="relative min-h-[21rem]"><Image src={image("electrode-top-tight")} alt="Ash G.I. and copper chemical earthing electrodes" width={313} height={900} sizes="200px" className="absolute bottom-0 left-4 h-[95%] w-[calc(100%-2rem)] origin-bottom object-contain object-bottom transition-transform duration-280 ease-(--ease) group-hover:scale-[1.04] group-active:scale-[1.04]" /></span></ProductPicture>
                  <span className="flex flex-col py-6 pr-5 sm:py-8 sm:pr-8">
                    <span className="font-display text-h3 font-semibold leading-[1.15] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{electrode.name}</span>
                    <span className="mt-3 text-muted">A pipe inside a pipe with gel compound between them, so the part that carries the current never touches the soil.</span>
                    <span className="mt-6 block sm:mt-auto">
                      {[["Ash-19", "G.I., for LT"], ["Ash-39", "G.I., for HT and arresters"], ["Ash-50", "Copper, 50 mm"], ["Ash-60", "Copper, 63 mm"]].map(([m, t]) => <span key={m} className="flex gap-4 border-t border-[#c9ced5] py-2.5 leading-snug"><span className="w-16 flex-none whitespace-nowrap font-semibold">{m}</span><span className="text-muted">{t}</span></span>)}
                    </span>
                  </span>
                </Link>
                {/* Electrode over two rows on the left; rod and compound side by side, the mobile kit as one wide tile under them. */}
                {byCategory("earthing").filter((p) => p !== electrode && p !== kit).map((p) => <div key={p.slug} className="lg:col-span-3"><ProductTile p={p} /></div>)}
                <Link href={`/products/${kit.slug}`} className="group col-span-2 grid grid-cols-[40%_1fr] items-center gap-x-5 bg-mist sm:gap-x-8 lg:col-span-6">
                  <ProductPicture name={`product-${kit.slug}`}><span className="block overflow-hidden"><Image src={image(kit.image)} alt={kit.name} width={900} height={900} sizes="(min-width:1024px) 18vw, 40vw" className="aspect-square w-full object-contain transition duration-280 ease-(--ease) group-hover:scale-[1.04] group-active:scale-[1.04]" /></span></ProductPicture>
                  <span className="py-5 pr-5 sm:pr-8">
                    <span className="block font-display text-lg font-semibold leading-snug group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{kit.name}</span>
                    <span className="mt-0.5 block text-base leading-snug text-muted">{kit.tag}</span>
                    <span className="mt-3 hidden text-base leading-snug text-muted sm:block">{kit.summary}</span>
                  </span>
                </Link>
              </div>
            )}
            {tab === "lightning" && <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">{byCategory("lightning").map((p) => <ProductTile key={p.slug} p={p} tall />)}</div>}
            {tab === "accessories" && (
              <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 xs:grid-cols-3 lg:grid-cols-6">
                {accessories.map((a) => <Tile key={a.id} href={`/products/earthing-accessories#${a.id}`} image={a.image} name={a.name} text={a.note} small />)}
                <Tile href="/products/earthing-pit-chamber-cover" image="pitround" name="Ash HDPE Earth Pit Cover" small />
                <Tile href="/products/exothermic-welding-material" image="exo/kit-packets" name="Ash Exothermic Welding Material" alt="Ash graphite mould, handle clamp, welding powder packets and a finished joint" small />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
