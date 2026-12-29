# Structure India / Ash® — Design & Copy Contract

Every change to this site obeys this file. Reference points: Swiss International Typographic style, hardware
brands (Polestar, Anduril, Hilti, Teenage Engineering), studio frontends (Studio Freight, Locomotive, Instrument).

## 1. Banned template tropes

- **No glowing blobs.** No `radial-gradient` orange/amber halos on dark sections, headers or CTAs. Dark surfaces are
  flat matte `#0B0B0B` (`bg-night`) or `#111111` (`bg-ink`).
- **No `■` square before eyebrows.** Eyebrows are the shared `<Label>` (`components/shared/earth-mark.tsx`):
  `font-mono text-[11px] uppercase tracking-[0.14em]`, `text-black/45` on light, `text-white/45` on dark.
  Content is a technical index, e.g. `01 // Catalogue`, `IS 3043 · NF C 17-102`.
- **No stamped dark bento boxes** (`bg-[#141414] rounded-2xl` × 4). Use exposed 1px hairline grids
  (`border-t`/`divide-x`/`divide-y`, `black/10` on light, `white/12` on dark), asymmetric sticky splits, whitespace.
- **Two-tone headlines (white + grey) are rationed**: at most 2–3 on Home, plus the shared CTA band. Subpage
  headings are single-colour `#111111` on light, `#FFFFFF` on dark.
- **No card borders** around content cards or client logos. Group with tone (`bg-surface` / `#F6F5F2`) or hairlines.
- The scroll-scrubbed hero frame (square full-bleed at rest, clips to a rounded inset card on scroll) belongs to `/`
  only. Every other page opens with the light `<PageHeader>`.

## 2. Typography & grid

- Sans: Manrope (`font-sans`). Mono: JetBrains Mono (`font-mono`, loaded in `app/layout.tsx`) — **only** for specs,
  standards, table figures, section indices, product codes. Always `tabular-nums` on figures.
- Display: `tracking-[-0.035em] leading-[1.03]`. Section rhythm `py-20 lg:py-28`.
- One container: `max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20` (`.container-site` = `.container-hero`).
  Everything aligns to its left edge.
- Render units properly: `≤ ≥ ≈ Ω Ω·m µs` (Manrope lacks `≤ ≥ ≈`; use the mono face or system-ui for those glyphs).

## 3. Motion

- Framer Motion only, via `m.*` components. `MotionProvider` (mounted once in `app/layout.tsx`) wraps the app in
  `<LazyMotion strict>` (features loaded async from `components/motion/features.ts`; `domMax`, because `layoutId`
  indicators need it) and `<MotionConfig reducedMotion="user">`. Importing `motion.*` throws under `strict`.
- One curve: `cubic-bezier(0.16, 1, 0.3, 1)` — `--ease-out-soft` in CSS, `EASE` in `lib/motion.ts`. No springs, no bounce.
- Image frames: `overflow-hidden`, hover `scale-[1.03]` over `400ms`.
- Buttons/links: `↗` glides `translate-x-0.5 -translate-y-0.5` (`.btn`, `.link-arrow`); colour/opacity shifts only.
  No pulsing glows, no heavy shadows.
- Route change: `app/template.tsx`, opacity + 10px rise, 350 ms, no exit animation. `<PageHeader>` has no reveal of its own.
  `<ScrollManager>` opens every load and route at 0 (or its #hash) with browser restoration off; never set `scroll-behavior: smooth` on `html`.
- First visit only (`sessionStorage`): `<SiteLoader>` in `app/layout.tsx`, 750 ms count, 100 ms hold, 550 ms lift on `EASE_IN_OUT`,
  the one exception to the shared curve. Its lockup enters in CSS, so it shows before hydration. Skipped for reduced motion.
- Header: scroll-scrubbed colours are CSS variables on `<m.header>`, read only by the Home classes. Never bind them as
  inline `style` on the links or logo; Framer leaves the last value behind and inner pages turn white-on-white.
- Scroll reveals: `<Reveal>` — opacity + 12px rise (8px on phones), 450 ms, `once: true`, `amount: 0.15`. `<Stagger>` /
  `<StaggerItem>` for card grids and 4-up columns only, `staggerChildren: 0.06`. Ledger and table rows
  share one `<Reveal>`; no per-row, per-label or per-logo entrances. Never wrap above-the-fold LCP content
  (hero headline, page header) in a scroll-gated reveal.
- Shared `layoutId` indicators only: `nav-active-indicator`, `client-filter-pill`, `section-nav-marker` (300 ms), `ese-mast-underline` (350 ms).
- Never put `overflow-hidden` on an ancestor of a `position: sticky` element (use `overflow-x: clip`), and make
  the sticky element the grid item itself, not a child of a same-height wrapper.
  `MotionConfig reducedMotion="user"` + the CSS reduced-motion block must stay.

## 4. Copy standard (every page)

- Audience: plant heads, MEP/electrical consultants, EPC procurement leads, PSU/GeM tender evaluators.
- Voice: authoritative, calm, technical, transparent, concise.
- **Banned phrases:** "keeps working after the monsoon", "needs no looking after", "what people ask us on site",
  "Tell us about your site", "run the job", "the right engineer will get back to you", "no sub-letting",
  "own people", "stands behind it", "Four rules we do not bend" — and anything in the same casual register.
- **Preferred vocabulary:** critical infrastructure, lifecycle compliance, soil resistivity survey, commissioning
  verification, turnkey EPC, in-house execution teams (zero subcontracting), formal technical proposal,
  institutional tenders, audit-ready documentation.
- Fixed facts: `+91 98685 25835 / 36` (both `tel:` links via `<MobilePair>`), `STRUCTURE INDIA` footer wordmark,
  est. 2000 (registered as a firm 2005), Ghaziabad, ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018, CE, RoHS, IS 3043, NF C 17-102 (2011),
  MSME Udyam & ZED, NSIC, IEC. Source of truth: `credentials` / `labReports` in `lib/site.ts`.
- **Claim only credentials listed in `lib/site.ts`** — never name a test lab, type test or certifying body not listed there. NABL accreditation belongs to
  partner labs (ISO/IEC 17025); never describe Structure India itself as an NABL lab.

## 5. Page architectures (do not converge them back into one template)

| Route | Layout |
|---|---|
| `/` | Photo hero (curved bottom), logo strip, 4-col hardware grid, Swiss metrics, dark services index, chemical earthing split, dark Stormflash band, industries index, FAQ |
| `/services` | PageHeader → sticky-left index (01–05) / scrolling-right hairline modules → matte band with continuous 4-col hairline grid + soil row → 2-col engagement comparison |
| `/clients` | PageHeader → open logo wall → matte band, 4-col hairline tender grid → sector index 01–08 |
| `/about` | PageHeader → 12-col narrative + photo → 2×2 hairline principles on `#F6F5F2` → identity split + registration ledger |
| `/resources` | PageHeader + text jump links → sticky TOC (col-span-3) / spec manual (col-span-9) |
| `/certifications` | PageHeader + compliance-pack link → 3-col hairline ledger (gap-px over `black/10`) → matte standards band |
| `/contact` | PageHeader → form + hairline sidebar, query-param prefill (`type`, `inquiry`, `service`, `product`, `doc`) |
| `/products`, `/products/[slug]` | PageHeader, borderless cards, mono spec tables |

Navigation: `NAV_LINKS` in `lib/site.ts` is the only route list (desktop bar + mobile drawer). The desktop bar shows from `xl` (1280px); below that the drawer is used, so the 7 links never wrap.

All pages end with `<CtaBand>` (flat matte, no glow) flowing into the footer.
