# Structure India website

Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion, Lucide icons.

    npm install
    npm run dev

## Connect your backend

The enquiry form sends through one function: `sendEnquiry` in `lib/enquiry.ts`. Replace its body with your API call; the example is in the comment there. Return `"sent"` when the enquiry is saved, or throw an `Error` whose message the visitor should see.

Until then the form opens the visitor's email app with the enquiry filled in. It never says "sent" on its own.

`/contact?product=<slug>`, `/contact?item=<accessory id>` and `/contact?type=datasheet` fill in the form.

## Where things are

| Change | File |
| --- | --- |
| Products, accessories, weld joints, specification tables | `lib/products.ts` |
| Phones (`phones`, in display order), email, addresses, year, clients, certificates, services, order steps, FAQ | `lib/site.ts` |
| Brand red and other colours, type sizes, buttons | `app/globals.css` (`--color-red` recolours the site) |
| Opening picture and headline | `components/Hero.tsx`, `public/img/hero/products.webp` |
| Menu order; Clients and Certificates sit under About (`company`) | `lib/site.ts` |
| Loader (first visit of a session, about one second) | `components/Loader.tsx`; remove `<Loader />` from `app/layout.tsx` to drop it |
| Animation easing for the whole site | `components/Motion.tsx` |
| Product pictures (transparent WebP) | `public/img/products/` |
| Privacy contact, retention, law and courts (privacy policy and terms) | `lib/site.ts` (`legal`) |
| Redirects from old product addresses | `next.config.ts` |

To use a real photo instead of a picture, save it over the file with the same name.

Visitors who have "reduce motion" switched on get the same pages without the loader or sliding.
