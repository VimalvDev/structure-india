# Ash by Structure India — website

Marketing and catalogue site for Ash maintenance-free earthing and lightning protection.
Next.js 16 (App Router), Tailwind CSS 4, Framer Motion, Resend for enquiry email.

## Getting started

```bash
cp .env.example .env.local   # fill in Resend, Upstash and Turnstile keys
npm install
npm run dev                  # http://localhost:3000
```

`npm run build` type-checks and builds; `npm run lint` runs ESLint.

## Project structure

```
app/                    Routes only: pages, API handlers, sitemap, layout
  api/contact/          Contact form → validation, rate limit, Turnstile, Resend
  api/product-enquiry/  "Request a callback" on product pages
  products/[slug]/      Product detail, statically generated from lib/data
components/
  layout/               Header (mega-menu), mobile nav, footer
  home/                 One file per home-page section
  products/             Product card, callback modal, on-page section nav
  forms/                Contact form
  shared/               Building blocks used on several pages (page header, CTA band, FAQ…)
  motion/               Framer Motion primitives (see below)
lib/
  site.ts               Company details, navigation, clients, credentials
  data/                 Product catalogue, groups, services, FAQ
  server/               Server-only clients: Resend, Upstash rate limit, Turnstile
  email/templates/      React Email templates
  validations/          Zod schemas
  format.ts, phone.ts   Small shared helpers
  motion.ts             Shared easing and viewport settings
docs/                   Design brief and legacy-site reference
```

## Motion

Animation follows the design brief in `docs/DESIGN.md`: short fades and rises, no scroll-jacking.
Use the primitives in `components/motion/` rather than writing one-off `motion.*` code:

| Component        | Use for                                                        |
| ---------------- | -------------------------------------------------------------- |
| `Reveal`         | A block that fades and rises once when scrolled into view      |
| `Stagger` / `StaggerItem` | Lists and grids; `lift` adds a hover rise to cards    |
| `RevealImage`    | `fill` images that settle from a slight zoom (not above the fold) |
| `CountUp`        | Numbers that count up on view; server-renders the final value  |
| `DrawLine`       | Decorative hairlines that draw in                              |
| `ScrollProgress` | Reading-progress bar under the header on long pages            |

`MotionProvider` in the root layout respects the visitor's reduced-motion setting.
