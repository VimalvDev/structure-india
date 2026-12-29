import { Download, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { categories } from "@/lib/products";
import { catalogues, company, nav, services, site } from "@/lib/site";
import { Logo } from "./Logo";
import { SiLogo } from "./SiLogo";

export function Footer() {
  const a = "inline-block py-1 pointer-coarse:py-2.5 text-white/85 hover:text-white hover:underline hover:underline-offset-4";
  const row = "flex gap-3 [&_svg]:mt-1 [&_svg]:size-[1.1rem] [&_svg]:flex-none";
  return (
    <footer className="bg-storm text-white">
      <div className="wrap grid gap-x-10 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          <p className="flex items-center gap-3"><SiLogo className="size-12 flex-none text-white" /><span className="font-display text-xl font-bold">Structure India</span></p>
          <p className="mt-5 max-w-sm text-white/85">Structure India makes Ash® earthing and LeeSas lightning protection in Ghaziabad. Established in {site.since}.</p>
          <address className="mt-6 space-y-3 not-italic text-white/85">
            <p className={row}><MapPin aria-hidden /><span>{site.corporateOffice.map((l) => <span key={l} className="block">{l}</span>)}</span></p>
            <p className={row}><Phone aria-hidden /><span>{[site.mobile, site.office, site.landline].map((t) => <a key={t.label} className="block hover:underline pointer-coarse:py-2" href={t.href}>{t.label}</a>)}</span></p>
            <p className={row}><Mail aria-hidden /><a className="break-all hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          </address>
        </div>
        <nav aria-label="Products" className="lg:col-span-3 lg:col-start-6"><p className="font-semibold">Products</p><ul className="mt-3">{categories.map((c) => <li key={c.id}><Link className={a} href={`/products#${c.id}`}>{c.short}</Link></li>)}<li><Link className={a} href="/products">All products</Link></li></ul>
          <p className="mt-7 font-semibold">Catalogues</p><ul className="mt-3">{catalogues.map((d) => <li key={d.file}><a className={`${a} !inline-flex items-center gap-2`} href={d.file} download><Download aria-hidden className="size-4" />{d.name}</a></li>)}</ul></nav>
        <nav aria-label="Services" className="lg:col-span-2"><p className="font-semibold">Services</p><ul className="mt-3">{services.map((s) => <li key={s.slug}><Link className={a} href={`/services#${s.slug}`}>{s.name}</Link></li>)}</ul></nav>
        <nav aria-label="Company" className="lg:col-span-2"><p className="font-semibold">Company</p><ul className="mt-3">{[...company, ...nav.filter((n) => n.href !== "/services")].map((n) => <li key={n.href}><Link className={a} href={n.href}>{n.label}</Link></li>)}</ul></nav>
      </div>
      <div className="border-t border-white/20"><div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-5 text-[0.9375rem] text-white/75"><p className="flex items-center gap-3"><Logo className="h-6 w-auto flex-none text-white" /><span>© {new Date().getFullYear()} Structure India. Ash® is a registered trademark of Structure India.</span></p><p>ISO 9001, 14001 and 45001 certified</p></div></div>
    </footer>
  );
}
