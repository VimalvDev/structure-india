"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { EASE } from "@/lib/motion"
import { ChevronDown, Menu } from "lucide-react";
import MobileNavDrawer from "./mobile-nav";
import { productGroups, getGroupProducts } from "@/lib/data/product-groups";
import { shortProductName } from "@/lib/data/products";
import { mainNav, site } from "@/lib/site";


const megaColumn: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on navigation (adjusting state during render, per React docs)
  const [lastPath, setLastPath] = React.useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-md transition-[border-color,box-shadow] duration-200 ${
          scrolled ? "border-line shadow-[0_1px_2px_rgba(0,0,0,0.04)]" : "border-transparent"
        }`}
      >
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[72px]">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Ash by Structure India, home">
            <Image src="/ash-logo.png" alt="" width={1912} height={823} className="h-8 w-auto lg:h-9" priority />
            <span className="hidden h-7 w-px bg-line-strong sm:block" aria-hidden="true" />
            <span className="hidden text-[15px] font-semibold tracking-[-0.01em] text-ink sm:block">
              Structure India
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                const base = `relative flex h-9 items-center rounded-md px-3 text-[15px] transition-colors duration-150 ${
                  active ? "text-ink" : "text-ink-muted hover:bg-surface-alt hover:text-ink"
                }`;
                if (item.label === "Products") {
                  return (
                    <li key={item.href} onMouseEnter={openMega} onMouseLeave={closeMegaSoon} className="flex items-center">
                      <Link href={item.href} className={base}>
                        {item.label}
                        {active && <ActiveDot />}
                      </Link>
                      <button
                        type="button"
                        className="-ml-1 flex h-9 w-7 items-center justify-center rounded-md text-ink-muted transition-colors hover:text-ink"
                        aria-expanded={megaOpen}
                        aria-controls="mega-products"
                        aria-label="Product categories"
                        onClick={() => setMegaOpen((v) => !v)}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                          strokeWidth={1.5}
                        />
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={base}>
                      {item.label}
                      {active && <ActiveDot />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phones[1].href}
              className="hidden px-3 text-[15px] text-ink-muted transition-colors hover:text-ink xl:block"
            >
              {site.phones[1].display}
            </a>
            <Link href="/contact?type=quote" className="btn btn-dark hidden h-10 px-4 text-sm sm:inline-flex">
              Request a quote
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-alt lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="mega-products"
              key="mega"
              onMouseEnter={openMega}
              onMouseLeave={closeMegaSoon}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.06)] lg:block"
            >
              <motion.div
                className="container-site grid grid-cols-[1fr_1fr_1fr_1fr_280px] gap-8 py-8"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
              >
                {productGroups.map((group) => (
                  <motion.div key={group.id} variants={megaColumn}>
                    <Link
                      href={`/products#${group.id}`}
                      className="text-sm font-medium text-ink-faint transition-colors hover:text-ink"
                    >
                      {group.label}
                    </Link>
                    <ul className="mt-3 space-y-1">
                      {getGroupProducts(group).map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/products/${p.slug}`}
                            className="-mx-2 block rounded-md px-2 py-1.5 text-[15px] text-ink transition-colors hover:bg-surface-alt"
                          >
                            {shortProductName(p.name)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
                <motion.div variants={megaColumn} className="rounded-xl bg-surface-alt p-5">
                  <p className="text-[15px] font-semibold text-ink">Not sure which system fits?</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Send soil type, load and location. We will recommend an electrode and pit count.
                  </p>
                  <Link href="/contact?type=quote" className="link-arrow mt-4 text-sm">
                    Talk to an engineer
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileNavDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function ActiveDot() {
  return (
    <motion.span
      layoutId="nav-active"
      className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-ash-orange lg:-bottom-[17px]"
      transition={{ duration: 0.3, ease: EASE }}
      aria-hidden="true"
    />
  );
}
