"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { animate, m, type MotionStyle, useMotionValue, useTransform } from "framer-motion";
import { EASE } from "@/lib/motion"
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import MobileNavDrawer from "./mobile-nav";
import { productGroups, getGroupProducts } from "@/lib/data/product-groups";
import { shortProductName } from "@/lib/data/products";
import { NAV_LINKS } from "@/lib/site";

// The open bar and the mega panel share one solid surface so they read as a single sheet (no seam).
const MENU_BG = "bg-[#FAF9F6]";
// Link colours ease on hover only; a route change must switch them instantly.
const HOVER = "hover:transition-colors";
// Menu motion: unfurl and glide on the same curve; close faster so nothing lingers over the hero.
const UNFURL = "ease-[cubic-bezier(0.16,1,0.3,1)] duration-[220ms]";

export default function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const pathname = usePathname();
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on navigation (adjusting state during render, per React docs)
  const [lastPath, setLastPath] = React.useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  const headerRef = React.useRef<HTMLElement>(null);
  // Home only: the header floats over the dark hero and its light surface is scrubbed by scroll, 0 = clear, 1 = solid.
  // Inner pages never read it: their colours are plain classes, so they are right on the first render.
  const home = pathname === "/";
  const scrollProgress = useMotionValue(home ? 0 : 1);
  const menuProgress = useMotionValue(0);
  const progress = useTransform(() => Math.max(scrollProgress.get(), menuProgress.get()));
  const surfaceOpacity = useTransform(() => Math.max(scrollProgress.get() * 0.96, menuProgress.get()));
  const borderColor = useTransform(progress, [0.45, 1], ["rgba(17,17,17,0)", "rgba(17,17,17,0.08)"]);
  const lightLogo = useTransform(progress, [0.15, 0.7], [1, 0]);
  const darkLogo = useTransform(progress, [0.25, 0.8], [0, 1]);
  const linkColor = useTransform(progress, [0.2, 0.75], ["rgba(255,255,255,0.88)", "rgba(17,17,17,0.72)"]);
  const inkColor = useTransform(progress, [0.2, 0.75], ["#FFFFFF", "#111111"]);
  const pillColor = useTransform(progress, [0.2, 0.75], ["#111111", "#FFFFFF"]);
  const dividerColor = useTransform(progress, [0.2, 0.75], ["rgba(255,255,255,0.25)", "rgba(17,17,17,0.18)"]);

  // An open menu eases the bar to solid so the panel/drawer connects to it, then hands back to the live scroll value.
  React.useEffect(() => {
    const controls = animate(menuProgress, megaOpen || mobileOpen ? 1 : 0, { duration: 0.25, ease: EASE });
    return () => controls.stop();
  }, [megaOpen, mobileOpen, menuProgress]);

  // Layout effect: on reload/back mid-page the progress is set before first paint (no transparent flash).
  React.useLayoutEffect(() => {
    const hero = home ? document.getElementById("home-hero") : null;
    let frame = 0;
    const check = () => {
      frame = 0;
      if (!hero) {
        scrollProgress.set(1);
        return;
      }
      const navH = headerRef.current?.offsetHeight ?? 76;
      // 120px zone across the hero's exit edge: clear while 100px of hero shows below the bar, solid once it's gone.
      const startY = navH + 100;
      const endY = navH - 20;
      const raw = (startY - hero.getBoundingClientRect().bottom) / (startY - endY);
      scrollProgress.set(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home, scrollProgress]);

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
  // Scroll-scrubbed colours reach the bar only as CSS variables that the Home classes read. Bound directly as inline
  // styles they outlived the route change: Framer leaves its last value on the element, white text on a white page.
  const scrubbed = {
    "--nav-surface": surfaceOpacity,
    "--nav-border": borderColor,
    "--nav-logo-light": lightLogo,
    "--nav-logo-dark": darkLogo,
    "--nav-link": linkColor,
    "--nav-ink": inkColor,
    "--nav-pill": pillColor,
    "--nav-divider": dividerColor,
  } as MotionStyle; // the type omits CSS variables; Framer supports them
  const closeMega = () => {
    cancelClose();
    setMegaOpen(false);
  };

  return (
    <>
      <m.header
        ref={headerRef}
        style={scrubbed}
        className={`${home ? "fixed inset-x-0" : "sticky"} top-0 z-50 border-b border-transparent`}
      >
        {/* The surface is always mounted with its blur: creating that layer as the menu opened flashed transparent for a frame.
            On inner pages a closing bar keeps the menu colour until the panel is gone. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -bottom-px -z-10 border-b backdrop-blur-md ${megaOpen ? MENU_BG : home ? "bg-white" : "bg-white/95"} ${
            home
              ? "border-[var(--nav-border)] opacity-[var(--nav-surface)]"
              : `${megaOpen ? "border-transparent" : "border-black/8 delay-150"} transition-[background-color,border-color] duration-150 ease-out`
          }`}
        />
        <div className={`${home ? "container-hero" : "container-site"} flex h-16 items-center justify-between gap-6 lg:h-[72px]`}>
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Ash by Structure India, home">
            {/* Green and white logo stacked and crossfaded in step with the bar, instead of a hard filter swap */}
            <span className="relative block">
              <span className={`block ${home ? "opacity-[var(--nav-logo-dark)]" : ""}`}>
                <Image src="/ash-logo.png" alt="" width={1912} height={823} className="h-8 w-auto lg:h-9" loading="eager" />
              </span>
              {home && (
                <span className="absolute inset-0 opacity-[var(--nav-logo-light)]">
                  <Image
                    src="/ash-logo.png"
                    alt=""
                    width={1912}
                    height={823}
                    className="h-8 w-auto brightness-0 invert lg:h-9"
                    loading="eager"
                  />
                </span>
              )}
            </span>
            <span
              className={`hidden h-7 w-px sm:block ${home ? "bg-[var(--nav-divider)]" : "bg-line-strong"}`}
              aria-hidden="true"
            />
            <span
              className={`hidden text-[15px] font-semibold tracking-[-0.01em] sm:block ${home ? "text-[var(--nav-ink)]" : "text-ink"}`}
            >
              Structure India
            </span>
          </Link>

          <nav aria-label="Main" className="hidden self-stretch xl:block">
            <ul className="flex h-full items-center gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                const base = `relative flex h-9 items-center rounded-full px-3 text-[15px] ${
                  home ? "text-[var(--nav-link)]" : `${HOVER} ${active ? "text-ink" : "text-ink/75 hover:text-ink"}`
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
                        className={`-ml-1 flex h-9 w-7 items-center justify-center rounded-full ${
                          home ? "text-[var(--nav-link)]" : `${HOVER} ${megaOpen ? "text-ink" : "text-ink/75 hover:text-ink"}`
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
              className={`btn hidden h-10 px-4 text-sm sm:inline-flex ${home ? "bg-[var(--nav-ink)] text-[var(--nav-pill)] transition-transform" : "btn-dark"}`}
            >
              Request a quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className={`flex h-10 w-10 items-center justify-center rounded-full xl:hidden ${
                home ? "text-[var(--nav-ink)] hover:bg-black/5" : `${HOVER} text-ink hover:bg-surface-alt`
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
          className={`absolute inset-x-0 top-full hidden border-b border-line transition-[clip-path,visibility] xl:block ${MENU_BG} ${
            megaOpen
              ? `visible [clip-path:inset(0_0_0%_0)] ${UNFURL}`
              : "pointer-events-none invisible [clip-path:inset(0_0_100%_0)] duration-150 ease-in"
          }`}
        >
          {/* The whole grid glides up as one unit (no per-column stagger) */}
          <div
            className={`${home ? "container-hero" : "container-site"} grid grid-cols-[1fr_1fr_1fr_1fr_280px] gap-8 py-8 transition-[opacity,translate] ${
              megaOpen ? `translate-y-0 opacity-100 ${UNFURL}` : "-translate-y-1.5 opacity-0 duration-[110ms] ease-in"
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
      </m.header>

      {/* Dims the page under the open menu. Sits below the header (z-40 vs z-50), so the bar and panel stay
          bright. Click it to close; closed it is pointer-events-none so it never blocks the page. */}
      <div
        aria-hidden="true"
        onClick={closeMega}
        className={`fixed inset-0 z-40 hidden bg-black/25 transition-opacity duration-[180ms] ease-out xl:block ${
          megaOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <MobileNavDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function ActiveDot() {
  return (
    <m.span
      layoutId="nav-active-indicator"
      className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-ash-orange lg:-bottom-[17px]"
      transition={{ duration: 0.3, ease: EASE }}
      aria-hidden="true"
    />
  );
}
