"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { accessories, byCategory, categories, image } from "@/lib/products";
import { company, nav, site } from "@/lib/site";
import { base, fast } from "@/lib/motion";
import { SiLogo } from "./SiLogo";
import { Button } from "./ui";

type Panel = "about" | "products" | null;

// swap: one menu replaced another, so they crossfade instead of closing and reopening.
const aboutMenu = {
  hidden: (swap: boolean) => ({ opacity: 0, y: swap ? 0 : -6 }),
  show: { opacity: 1, y: 0, transition: { ...fast, staggerChildren: 0.02 } },
  gone: { opacity: 0, transition: fast },
};
const megaMenu = {
  hidden: (swap: boolean) => (swap ? { opacity: 0, height: "auto" } : { opacity: 1, height: 0 }),
  show: { opacity: 1, height: "auto", transition: { ...base, staggerChildren: 0.02 } },
  gone: (swap: boolean) => (swap ? { opacity: 0, transition: fast } : { height: 0, transition: base }),
};
const menuItem = { hidden: { opacity: 0, y: 4 }, show: { opacity: 1, y: 0, transition: fast } };

export function Header() {
  const path = usePathname();
  const [{ open, swap }, setMenu] = useState<{ open: Panel; swap: boolean }>({ open: null, swap: false });
  const setOpen = (next: Panel) => setMenu((m) => (m.open === next ? m : { open: next, swap: !!m.open && !!next }));
  const [hot, setHot] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toggles = useRef<Partial<Record<"about" | "products", HTMLButtonElement | null>>>({});

  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu((m) => { if (m.open) toggles.current[m.open]?.focus(); return { open: null, swap: false }; });
      setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // After 80px the header slims from 80 to 64px and takes a shadow (globals.css, html[data-small]).
  useEffect(() => {
    const on = () => document.documentElement.toggleAttribute("data-small", window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { const h = document.documentElement; h.style.overflow = drawer ? "hidden" : ""; h.toggleAttribute("data-menu", drawer); return () => { h.style.overflow = ""; h.removeAttribute("data-menu"); }; }, [drawer]);

  const hover = (panel: Panel) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(panel), panel ? 90 : 180); };
  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  const current = company.some((c) => active(c.href)) ? "about" : active("/products") || active("/metal-prices") ? "products" : nav.find((n) => active(n.href))?.href;
  // One red underline: on the hovered or focused item, else the open menu, else the current page.
  const mark = hot ?? open ?? current;
  const item = "relative flex h-full items-center font-medium hover:text-red-dark";
  const underline = (key: string) => key === mark && <motion.span layoutId="nav-underline" className="header-pin absolute inset-x-0 bottom-0 h-1 bg-red" transition={base} />;
  const point = (key: string) => ({ onMouseEnter: () => setHot(key), onFocus: () => setHot(key) });
  const group = "group border-b border-line";
  const row = "flex min-h-14 list-none items-center justify-between font-display text-lg font-semibold [&::-webkit-details-marker]:hidden";
  const thumb = (n: string) => <span className="size-14 flex-none bg-mist"><Image src={image(n)} alt="" width={112} height={112} className="size-14 object-contain" /></span>;

  const menuButton = (id: "about" | "products", label: string, controls: string) => (
    <button ref={(el) => { toggles.current[id] = el; }} type="button" className={`${item} gap-1.5`} aria-expanded={open === id} aria-controls={controls} onClick={() => { clearTimeout(timer.current); setOpen(open === id ? null : id); }} {...point(id)}>
      {label}<ChevronDown aria-hidden className={`size-4 transition-transform ${open === id ? "rotate-180" : ""}`} />{underline(id)}
    </button>
  );

  return (
    <>
      <header className="site-header sticky top-0 z-50 border-b border-line bg-white [view-transition-name:site-header]" onMouseLeave={() => hover(null)}>
        <div className="wrap flex h-15 items-stretch max-lg:pr-0 lg:h-19">
          {/* Shrinks with the bar after scroll (globals.css, .brand). */}
          <Link href="/" className="brand flex items-center gap-3 whitespace-nowrap" aria-label="Structure India, home">
            <SiLogo className="brand-mark size-[38px] flex-none text-si lg:size-[46px]" />
            <span className="brand-text block">
              <span className="brand-name block font-display text-lg font-bold leading-tight text-ink lg:text-xl">Structure India</span>
              <span className="brand-sub block text-[13px] font-medium leading-tight text-muted lg:text-sm">Makers of Ash® earthing</span>
            </span>
          </Link>
          <nav aria-label="Main" className="ml-auto hidden items-stretch gap-6 whitespace-nowrap lg:flex xl:gap-9" onMouseLeave={() => setHot(null)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHot(null); }}>
            <div className="relative flex items-stretch" onMouseEnter={() => hover("about")}>
              {menuButton("about", "About", "about-menu")}
              <AnimatePresence custom={swap}>
                {open === "about" && (
                  <motion.ul id="about-menu" className="header-pin absolute -left-6 top-full w-[19rem] border border-t-0 border-line bg-white py-2 shadow-[0_18px_34px_-20px_rgba(32,35,44,.45)]" variants={aboutMenu} custom={swap} initial="hidden" animate="show" exit="gone">
                    {company.map((c) => <motion.li key={c.href} variants={menuItem}><Link href={c.href} className="block px-6 py-3 hover:bg-mist" onClick={() => setOpen(null)}><span className="font-semibold">{c.label}</span><span className="block text-base text-muted">{c.text}</span></Link></motion.li>)}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <div className="flex items-stretch" onMouseEnter={() => hover("products")}>{menuButton("products", "Products", "mega")}</div>
            {nav.map((n) => (<Link key={n.href} href={n.href} className={item} onMouseEnter={() => { hover(null); setHot(n.href); }} onFocus={() => setHot(n.href)}>{n.label}{underline(n.href)}</Link>))}
          </nav>
          <div className="ml-7 hidden items-center gap-6 lg:flex xl:ml-10">
            <a href={site.mobile.href} className="hit hidden items-center gap-2 whitespace-nowrap font-medium hover:text-red-dark xl:flex"><Phone aria-hidden className="size-[1.1rem] text-red" />{site.mobile.label}</a>
            <Button href="/contact" className="whitespace-nowrap">Ask for a price</Button>
          </div>
          <button type="button" className="ml-auto grid w-15 place-items-center lg:hidden" aria-expanded={drawer} aria-controls="drawer" aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => setDrawer(!drawer)}>
            {drawer ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>

        <AnimatePresence custom={swap}>
          {open === "products" && (
            <motion.div id="mega" className="absolute inset-x-0 top-full hidden overflow-hidden border-b border-line bg-white lg:block" variants={megaMenu} custom={swap} initial="hidden" animate="show" exit="gone" onMouseEnter={() => hover("products")}>
              <div className="wrap grid grid-cols-4 gap-10 py-9">
                {categories.map((c) => (
                  <div key={c.id}>
                    <Link href={`/products#${c.id}`} className="font-display text-lg font-semibold hover:text-red-dark" onClick={() => setOpen(null)}>{c.short}</Link>
                    <div>
                      <ul className="mt-4 space-y-2">
                        {byCategory(c.id).filter((p) => !p.items || p.items !== accessories).map((p) => (<motion.li key={p.slug} variants={menuItem}><Link href={`/products/${p.slug}`} className="group flex items-center gap-3.5 leading-snug">{thumb(p.image)}<span className="group-hover:underline group-hover:underline-offset-4">{p.menu ?? p.name}</span></Link></motion.li>))}
                      </ul>
                    </div>
                  </div>
                ))}
                {/* The ten accessories as their own group, each jumping to its item. */}
                <div>
                  <Link href="/products/earthing-accessories" className="font-display text-lg font-semibold hover:text-red-dark" onClick={() => setOpen(null)}>Ash Earthing Accessories</Link>
                  <ul className="mt-4 space-y-1.5 text-base">{accessories.map((a) => <motion.li key={a.id} variants={menuItem}><Link href={`/products/earthing-accessories#${a.id}`} className="text-ink hover:text-red-dark hover:underline hover:underline-offset-4 pointer-coarse:inline-block pointer-coarse:py-2" onClick={() => setOpen(null)}>{a.name}{a.note && <span className="text-muted">, {a.note.toLowerCase()}</span>}</Link></motion.li>)}</ul>
                </div>
              </div>
              <div className="bg-mist"><div className="wrap flex items-center gap-8 py-4 text-base"><Link href="/products" className="link" onClick={() => setOpen(null)}>All products</Link><Link href="/certifications" className="link" onClick={() => setOpen(null)}>Certificates and test reports</Link><Link href="/metal-prices" className="link" onClick={() => setOpen(null)}>Metal price index</Link></div></div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {drawer && (
          <motion.div id="drawer" className="fixed inset-x-0 bottom-0 top-15 z-40 overflow-y-auto bg-white lg:hidden" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
            <nav aria-label="Main" className="wrap pb-10 pt-3">
              <details className={group}>
                <summary className={row}>About<ChevronDown aria-hidden className="size-5 group-open:rotate-180" /></summary>
                <div className="pb-4">{company.map((c) => <Link key={c.href} href={c.href} className="flex min-h-12 items-center text-lg" onClick={() => setDrawer(false)}>{c.label}</Link>)}</div>
              </details>
              <details className={group}>
                <summary className={row}>Products<ChevronDown aria-hidden className="size-5 group-open:rotate-180" /></summary>
                <div className="pb-5">
                  <Link href="/products" className="link flex min-h-11 w-fit items-center" onClick={() => setDrawer(false)}>All products</Link>
                  <Link href="/metal-prices" className="link flex min-h-11 w-fit items-center" onClick={() => setDrawer(false)}>Metal price index</Link>
                  {categories.map((c) => (<div key={c.id} className="mt-3"><p className="font-semibold">{c.short}</p><div className="mt-2 space-y-2">{byCategory(c.id).map((p) => (<Link key={p.slug} href={`/products/${p.slug}`} className="flex items-center gap-3.5">{thumb(p.image)}{p.menu ?? p.name}</Link>))}</div></div>))}
                </div>
              </details>
              {nav.map((n) => (<Link key={n.href} href={n.href} className={`border-b border-line ${row}`} onClick={() => setDrawer(false)}>{n.label}</Link>))}
              <Button href="/contact" className="mt-7 w-full" onClick={() => setDrawer(false)}>Ask for a price</Button>
              <Button href={site.mobile.href} variant="line" className="mt-3 w-full"><Phone aria-hidden />Call {site.mobile.label}</Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
