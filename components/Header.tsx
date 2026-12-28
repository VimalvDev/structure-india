"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { accessories, byCategory, categories, image } from "@/lib/products";
import { catalogues, company, nav, site } from "@/lib/site";
import { fast } from "@/lib/motion";
import { Logo } from "./Logo";
import { Button } from "./ui";

type Panel = "about" | "products" | null;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<Panel>(null);
  const [drawer, setDrawer] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const toggles = useRef<Partial<Record<"about" | "products", HTMLButtonElement | null>>>({});

  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen((o) => { if (o) toggles.current[o]?.focus(); return null; });
      setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { document.documentElement.style.overflow = drawer ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [drawer]);

  const hover = (panel: Panel) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(panel), panel ? 90 : 180); };
  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  const item = (on: boolean) => `relative flex h-full items-center font-medium hover:text-red-dark ${on ? "after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-red" : ""}`;
  const group = "group border-b border-line";
  const row = "flex min-h-14 list-none items-center justify-between text-xl font-semibold [font-stretch:90%] [&::-webkit-details-marker]:hidden";
  const thumb = (n: string) => <span className="size-14 flex-none bg-mist"><Image src={image(n)} alt="" width={112} height={112} className="size-14 object-contain" /></span>;

  const menuButton = (id: "about" | "products", label: string, on: boolean, controls: string) => (
    <button ref={(el) => { toggles.current[id] = el; }} type="button" className={`${item(on)} gap-1.5`} aria-expanded={open === id} aria-controls={controls} onClick={() => { clearTimeout(timer.current); setOpen(open === id ? null : id); }}>
      {label}<ChevronDown aria-hidden className={`size-4 transition-transform ${open === id ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white [view-transition-name:site-header]" onMouseLeave={() => hover(null)}>
        <div className="wrap flex h-[4.25rem] items-stretch max-lg:pr-0 lg:h-20">
          <Link href="/" className="flex items-center gap-4" aria-label="Structure India home">
            <Logo className="h-9 w-auto text-red lg:h-10" />
            <span className="whitespace-nowrap border-l border-line pl-4 font-semibold leading-tight">Structure India</span>
          </Link>
          <nav aria-label="Main" className="ml-auto hidden items-stretch gap-6 whitespace-nowrap lg:flex xl:gap-9">
            <div className="relative flex items-stretch" onMouseEnter={() => hover("about")}>
              {menuButton("about", "About", company.some((c) => active(c.href)), "about-menu")}
              <AnimatePresence>
                {open === "about" && (
                  <motion.ul id="about-menu" className="absolute -left-6 top-full w-[19rem] border border-t-0 border-line bg-white py-2 shadow-[0_18px_34px_-20px_rgba(32,35,44,.45)]" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={fast}>
                    {company.map((c) => <li key={c.href}><Link href={c.href} className="block px-6 py-3 hover:bg-mist" onClick={() => setOpen(null)}><span className="font-semibold">{c.label}</span><span className="block text-base text-muted">{c.text}</span></Link></li>)}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <div className="flex items-stretch" onMouseEnter={() => hover("products")}>{menuButton("products", "Products", active("/products"), "mega")}</div>
            {nav.map((n) => (<Link key={n.href} href={n.href} className={item(active(n.href))} onMouseEnter={() => hover(null)}>{n.label}</Link>))}
          </nav>
          <div className="ml-7 hidden items-center gap-6 lg:flex xl:ml-10">
            <a href={site.mobile.href} className="hit hidden items-center gap-2 whitespace-nowrap font-medium hover:text-red-dark xl:flex"><Phone aria-hidden className="size-[1.1rem] text-red" />{site.mobile.label}</a>
            <Button href="/contact" className="!min-h-11 whitespace-nowrap">Ask for a price</Button>
          </div>
          <button type="button" className="ml-auto grid w-[4.25rem] place-items-center lg:hidden" aria-expanded={drawer} aria-controls="drawer" aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => setDrawer(!drawer)}>
            {drawer ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>

        <AnimatePresence>
          {open === "products" && (
            <motion.div id="mega" className="absolute inset-x-0 top-full hidden overflow-hidden border-b border-line bg-white lg:block" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} onMouseEnter={() => hover("products")}>
              <div className="wrap grid grid-cols-[1fr_1fr_1.75fr] gap-10 py-9">
                {categories.map((c) => (
                  <div key={c.id}>
                    <Link href={`/products#${c.id}`} className="text-xl font-semibold [font-stretch:90%] hover:text-red-dark" onClick={() => setOpen(null)}>{c.short}</Link>
                    <div className={c.id === "accessories" ? "grid grid-cols-2 gap-x-8" : ""}>
                      <ul className="mt-4 space-y-2">
                        {byCategory(c.id).map((p) => (<li key={p.slug}><Link href={`/products/${p.slug}`} className="group flex items-center gap-3.5 leading-snug">{thumb(p.image)}<span className="group-hover:underline group-hover:underline-offset-4">{p.name}</span></Link></li>))}
                      </ul>
                      {c.id === "accessories" && <ul className="mt-4 space-y-1.5 text-base">{accessories.map((a) => <li key={a.id}><Link href={`/products/earthing-accessories#${a.id}`} className="text-muted hover:text-ink hover:underline hover:underline-offset-4 pointer-coarse:inline-block pointer-coarse:py-2" onClick={() => setOpen(null)}>{a.name}</Link></li>)}</ul>}
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-mist"><div className="wrap flex items-center gap-8 py-4 text-base"><Link href="/products" className="link" onClick={() => setOpen(null)}>All products</Link><span className="ml-auto text-muted">Catalogues</span>{catalogues.map((d) => <a key={d.file} href={d.file} download className="flex items-center gap-2 hover:underline hover:underline-offset-4"><Download aria-hidden className="size-4 text-red" />{d.name}</a>)}</div></div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {drawer && (
          <motion.div id="drawer" className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 overflow-y-auto bg-white lg:hidden" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
            <nav aria-label="Main" className="wrap pb-10 pt-3">
              <details className={group}>
                <summary className={row}>About<ChevronDown aria-hidden className="size-5 group-open:rotate-180" /></summary>
                <div className="pb-4">{company.map((c) => <Link key={c.href} href={c.href} className="flex min-h-12 items-center text-lg" onClick={() => setDrawer(false)}>{c.label}</Link>)}</div>
              </details>
              <details className={group}>
                <summary className={row}>Products<ChevronDown aria-hidden className="size-5 group-open:rotate-180" /></summary>
                <div className="pb-5">
                  <Link href="/products" className="link flex min-h-11 w-fit items-center" onClick={() => setDrawer(false)}>All products</Link>
                  {categories.map((c) => (<div key={c.id} className="mt-3"><p className="font-semibold">{c.short}</p><div className="mt-2 space-y-2">{byCategory(c.id).map((p) => (<Link key={p.slug} href={`/products/${p.slug}`} className="flex items-center gap-3.5">{thumb(p.image)}{p.name}</Link>))}</div></div>))}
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
