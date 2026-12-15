"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion"
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import MobileNavDrawer from "./mobile-nav";
import { productGroups, getGroupProducts } from "@/lib/data/product-groups";
import { shortProductName } from "@/lib/data/products";
import { mainNav } from "@/lib/site";

// Pages that open with a full-bleed dark hero: the header floats transparent over it until scroll.
const DARK_HERO_PATHS = ["/", "/services", "/clients"];
// The open bar and the mega panel share one solid surface so they read as a single sheet (no seam).
const MENU_BG = "bg-[#FAF9F6]";
// One timing for every colour change in the bar, so background, text and logo flip together.
const SYNC = "duration-150 ease-out";
// Menu motion: unfurl and glide on the same curve; close faster so nothing lingers over the hero.
const UNFURL = "ease-[cubic-bezier(0.22,1,0.36,1)] duration-[220ms]";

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
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (closeTimer.current) clearTimeout(closeTimer.current);
      setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  // One open flag, one pending close. Re-entering the trigger or panel within 120ms cancels the close.
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openMega = () => {
    cancelClose();
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120);
  };
  React.useEffect(() => cancelClose, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));
  // On Home the header floats inside the framed hero until the page scrolls (or the mega menu opens).
  const overHero = DARK_HERO_PATHS.includes(pathname);
  const clear = overHero && !scrolled && !megaOpen;
  // Returning to the transparent bar waits for the panel to finish closing (150ms), so a dark bar never
  // sits on top of a still-visible light panel. Opening is immediate; hover stays immediate.
  const sync = `${SYNC} ${clear ? "delay-[150ms] hover:delay-0" : "delay-0"}`;
  const closeMega = () => {
    cancelClose();
    setMegaOpen(false);
  };

  return (
    <>
      {/* Solid surfaces only. A translucent bar with backdrop-blur made Chromium create a new compositing
          layer the moment the menu opened and paint one frame without it: the transparent flash. */}
      <header
        className={`${overHero ? "fixed inset-x-0" : "sticky"} top-0 z-50 border-b transition-[background-color,border-color,box-shadow] ${SYNC} ${
          // On every close (not just back to transparent) the bar keeps the menu surface until the panel is gone
          megaOpen ? "delay-0" : "delay-[150ms]"
        } ${
          clear
            ? "border-transparent bg-transparent"
            : megaOpen
              ? `border-transparent ${MENU_BG}`
              : `bg-paper ${scrolled ? "border-line shadow-[0_1px_2px_rgba(0,0,0,0.04)]" : "border-transparent"}`
        }`}
      >
        <div className={`${overHero ? "container-hero" : "container-site"} flex h-16 items-center justify-between gap-6 lg:h-[72px]`}>
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Ash by Structure India, home">
            {/* Green and white logo stacked and crossfaded in step with the bar, instead of a hard filter swap */}
            <span className="relative block">
              <Image
                src="/ash-logo.png"
                alt=""
                width={1912}
                height={823}
                className={`h-8 w-auto transition-opacity lg:h-9 ${sync} ${clear ? "opacity-0" : "opacity-100"}`}
                loading="eager"
              />
              <Image
                src="/ash-logo.png"
                alt=""
                width={1912}
                height={823}
                className={`absolute inset-0 h-8 w-auto brightness-0 invert transition-opacity lg:h-9 ${sync} ${clear ? "opacity-100" : "opacity-0"}`}
                loading="eager"
              />
            </span>
            <span
              className={`hidden h-7 w-px transition-colors sm:block ${sync} ${clear ? "bg-white/25" : "bg-line-strong"}`}
              aria-hidden="true"
            />
            <span
              className={`hidden text-[15px] font-semibold tracking-[-0.01em] transition-colors sm:block ${sync} ${clear ? "text-white" : "text-ink"}`}
            >
              Structure India
            </span>
          </Link>

          <nav aria-label="Main" className="hidden self-stretch lg:block">
            <ul className="flex h-full items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                const base = `relative flex h-9 items-center rounded-full px-3 text-[15px] transition-colors ${sync} ${
                  clear ? "text-white/80 hover:text-white" : active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`;
                if (item.label === "Products") {
                  return (
                    // Full bar height: the hover area reaches the panel's top edge, so moving down never leaves it
                    <li key={item.href} onMouseEnter={openMega} onMouseLeave={closeMegaSoon} className="flex h-full items-center">
                      <Link href={item.href} className={base}>
                        {item.label}
                        {active && <ActiveDot />}
                      </Link>
                      <button
                        type="button"
                        className={`-ml-1 flex h-9 w-7 items-center justify-center rounded-full transition-colors ${sync} ${
                          clear ? "text-white/80 hover:text-white" : megaOpen ? "text-ink" : "text-ink-muted hover:text-ink"
                        }`}
                        aria-expanded={megaOpen}
                        aria-controls="mega-products"
                        aria-label="Product categories"
                        onClick={() => setMegaOpen((v) => !v)}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-150 ease-out ${megaOpen ? "rotate-180" : ""}`}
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
            <Link
              href="/contact?type=quote"
              className={`btn hidden h-10 px-4 text-sm sm:inline-flex ${sync} ${clear ? "bg-white text-ink hover:bg-dim" : "btn-dark"}`}
            >
              Request a quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${sync} ${
                clear ? "text-white hover:bg-white/10" : "text-ink hover:bg-surface-alt"
              }`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Always mounted. Opens with a clip reveal from the bar's bottom edge on a solid surface (no fading
            panel over the hero). Closed = clipped, invisible and pointer-events-none, so a closing panel
            can never catch the cursor and re-open itself. */}
        <div
          id="mega-products"
          onMouseEnter={openMega}
          onMouseLeave={closeMegaSoon}
          className={`absolute inset-x-0 top-full hidden border-b border-line transition-[clip-path,visibility] lg:block ${MENU_BG} ${
            megaOpen
              ? `visible [clip-path:inset(0_0_0%_0)] ${UNFURL}`
              : "pointer-events-none invisible [clip-path:inset(0_0_100%_0)] duration-150 ease-in"
          }`}
        >
          {/* The whole grid glides up as one unit (no per-column stagger) */}
          <div
            className={`${overHero ? "container-hero" : "container-site"} grid grid-cols-[1fr_1fr_1fr_1fr_280px] gap-8 py-8 transition-[opacity,translate] ${
              megaOpen ? `translate-y-0 opacity-100 ${UNFURL}` : "translate-y-[10px] opacity-0 duration-[110ms] ease-in"
            }`}
          >
            {productGroups.map((group) => (
              <div key={group.id}>
                <Link href={`/products#${group.id}`} className="text-sm font-medium text-ink-faint transition-colors hover:text-ink">
                  {group.label}
                </Link>
                <ul className="mt-3 space-y-1">
                  {getGroupProducts(group).map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="-mx-2 block rounded-md px-2 py-1.5 text-[15px] text-ink transition-colors hover:bg-black/[0.04]"
                      >
                        {shortProductName(p.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="rounded-xl bg-black/[0.035] p-5">
              <p className="text-[15px] font-semibold text-ink">Not sure which system fits?</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Send soil type, load and location. We will recommend an electrode and pit count.
              </p>
              <Link href="/contact?type=quote" className="link-arrow mt-4 text-sm">
                Talk to an engineer
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Dims the page under the open menu. Sits below the header (z-40 vs z-50), so the bar and panel stay
          bright. Click it to close; closed it is pointer-events-none so it never blocks the page. */}
      <div
        aria-hidden="true"
        onClick={closeMega}
        className={`fixed inset-0 z-40 hidden bg-black/25 transition-opacity duration-[180ms] ease-out lg:block ${
          megaOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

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
