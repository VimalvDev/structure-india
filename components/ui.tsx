import { ArrowUpRight, Building2, ChevronLeft, Cable, CircuitBoard, CloudLightning, Droplets, Factory, Flame, Fuel, Phone, PlugZap, RadioTower, UtilityPole, Wheat, Zap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { image as pic, type Item, type Product, type SpecTable } from "@/lib/products";
import { site, uses, type Client } from "@/lib/site";
import { ScrollArea } from "./ScrollArea";

/** red: asking for a price only. ink: other main actions. line: secondary actions. white: on the red band. */
type ButtonLook = { variant?: "red" | "ink" | "line" | "white"; loading?: boolean };
type ButtonProps = ButtonLook & ((AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }));

/** Every .btn on the site: a Link for /paths, an <a> for tel: and outside links, otherwise a <button>. Hover, press and focus are in globals.css. */
export function Button({ variant = "red", loading = false, className = "", children, ...rest }: ButtonProps) {
  const cls = `btn btn-${variant} ${className}`;
  if (rest.href !== undefined) {
    const { href, ...a } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return href.startsWith("/") ? <Link href={href} className={cls} {...a}>{children}</Link> : <a href={href} className={cls} {...a}>{children}</a>;
  }
  const b = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" {...b} className={cls} disabled={b.disabled || loading} aria-busy={loading || undefined}>
      {loading && <span aria-hidden="true" className="size-[1.1rem] flex-none animate-spin rounded-full border-2 border-current border-r-transparent" />}
      {children}
    </button>
  );
}

/** Required credit for the copper data (components/CopperChart.tsx and the home page line): a plain, followed link. */
export const MetalChartsCredit = () => <span className="text-[13px] text-muted">Copper market data by <a href="https://metalcharts.org" className="underline decoration-1 underline-offset-2 hover:text-ink">MetalCharts</a></span>;

/** Model names such as Ash-39/3, Ash Spl-/2, Ash Mobile-19 or Ash B-F-C never break, not even at their hyphen. */
export const Models = ({ text }: { text: string | number }) => <>{String(text).split(/(Ash(?:-| Spl-| Mobile-| B-)[\w/-]*)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part))}</>;

/** ® in headings: small and raised, not as big as the letters. */
export const Reg = () => <span className="reg">®</span>;

/** A product name in a heading, with the ® after its leading "Ash". */
export const BrandName = ({ name }: { name: string }) => name.startsWith("Ash ") ? <>Ash<Reg />{name.slice(3)}</> : <>{name}</>;

export function Breadcrumb({ items }: { items: [string, string?][] }) {
  const parent = (items.findLast(([, href]) => href) ?? ["Home", "/"]) as [string, string];
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-muted">
      {/* Phones: one link back to the parent instead of a trail that wraps. */}
      <Link className="hit inline-flex items-center gap-1 hover:underline sm:hidden" href={parent[1]}><ChevronLeft aria-hidden className="size-4" />{parent[0]}</Link>
      <ol className="flex flex-wrap gap-x-2 max-sm:hidden">
        <li><Link className="hit hover:underline" href="/">Home</Link></li>
        {items.map(([label, href]) => (<li key={label} className="flex gap-x-2"><span aria-hidden="true">/</span>{href ? <Link className="hit hover:underline" href={href}>{label}</Link> : <span aria-current="page" className="text-ink">{label}</span>}</li>))}
      </ol>
    </nav>
  );
}

/** Inner page heading: the same light studio backdrop as the home page, with one product. */
export function PageHead({ title, text, crumb, art, artClass = "", children }: { title: ReactNode; text: string; crumb: [string, string?][]; art?: string; artClass?: string; children?: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden bg-[radial-gradient(50%_120%_at_80%_40%,#fbfcfc_0%,#eff1f3_50%,#e4e7ea_100%)]">
      <div className="wrap relative">
        <div className="relative z-10 py-9 lg:w-[62%] lg:py-14">
          <Breadcrumb items={crumb} />
          <h1 className="mt-7 max-w-[18ch] lg:mt-9">{title}</h1>
          <p className="mt-5 max-w-[56ch] text-lg text-[#454b57]">{text}</p>
          {children && <div className="mt-7">{children}</div>}
        </div>
        {art && <Image src={pic(art)} alt="" aria-hidden width={1000} height={1000} priority sizes="30vw" className={`pointer-events-none absolute left-[82%] top-1/2 hidden w-[25rem] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain lg:block ${artClass}`} />}
      </div>
    </div>
  );
}

/** `vt` names the picture so it grows into the same picture on the next page (see ProductPicture). */
export function Tile({ href, image, name, alt = name, text, tall = false, small = false, sizes = "(min-width:1024px) 24vw, 50vw", vt, photo }: { href: string; image: string; name: string; alt?: string; text?: string; tall?: boolean; small?: boolean; sizes?: string; vt?: string; photo?: string }) {
  const lift = "transition duration-280 ease-(--ease)";
  return (
    <Link href={href} className="group block">
      <ProductPicture name={vt}><span className="relative block overflow-hidden bg-mist transition-colors group-hover:bg-steel">
        <Image src={pic(image)} alt={alt} width={900} height={900} sizes={small ? "(min-width:1024px) 15vw, 33vw" : sizes} className={`w-full object-contain ${lift} group-hover:scale-[1.04] group-focus-visible:scale-[1.04] group-active:scale-[1.04] ${tall ? "aspect-[4/5]" : "aspect-square"}`} />
        {/* A real photograph, when the product has one, shows on hover. */}
        {photo && <Image src={photo} alt="" width={900} height={900} sizes={sizes} className={`absolute inset-0 size-full bg-white object-contain p-6 opacity-0 ${lift} group-hover:opacity-100 group-focus-visible:opacity-100`} />}
        <ArrowUpRight aria-hidden className={`absolute right-3 top-3 size-5 -translate-x-1 translate-y-1 text-ink opacity-0 ${lift} group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100`} />
      </span></ProductPicture>
      <span className={`mt-3 block font-display font-semibold leading-snug group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 ${small ? "text-base" : "text-lg"}`}>{name}</span>
      {text && <span className="mt-0.5 block text-base leading-snug text-muted">{text.replace(/(\d) (m|mm|kg)\b/g, "$1\u00a0$2")}</span>}
    </Link>
  );
}

export const ProductTile = ({ p, tall }: { p: Product; tall?: boolean }) => <Tile href={`/products/${p.slug}`} image={p.image} name={p.name} alt={p.alt} text={p.tag} tall={tall} vt={`product-${p.slug}`} photo={p.gallery?.find((g) => g.photo)?.src} />;

/** The same name on a tile and on the product page's main picture makes one grow into the other. Use a name once per page. */
export const ProductPicture = ({ name, children }: { name?: string; children: ReactNode }) => name ? <ViewTransition name={name} share="product" default="none">{children}</ViewTransition> : children;

/** A part sold on its own: picture, name, a line of text and, unless `ask` is false, a price link that fills in the enquiry form. */
export function ItemCard({ a, code, heading: H = "h3", ask = true }: { a: Item; code?: string; heading?: "h3" | "h4"; ask?: boolean }) {
  return (
    <li id={a.id} className="flex scroll-mt-28 flex-col target:outline-2 target:outline-offset-8 target:outline-red">
      <span className="block bg-mist"><Image src={pic(a.image)} alt={a.alt ?? a.name} width={820} height={820} sizes="(min-width:1024px) 24vw, (min-width:640px) 33vw, 50vw" className="aspect-square w-full object-contain" /></span>
      <H className="mt-4">{a.name}</H>{a.note && <p className="mt-0.5 text-base font-medium">{a.note}</p>}{code && <p className="mt-0.5 text-sm text-muted">Type {code}</p>}
      <p className="mb-3 mt-1.5 text-base leading-snug text-muted">{a.text}</p>
      {ask && <p className="mt-auto"><Link href={`/contact?item=${a.id}`} className="link">Ask for a price<span className="sr-only"> for {a.name}</span></Link></p>}
    </li>
  );
}

export function Specs({ t }: { t: SpecTable }) {
  const id = `spec-${t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div>
      <h2 id={id} className="pb-3 text-h3">{t.title}</h2>
      <ScrollArea labelledBy={id}>
      <table aria-labelledby={id} className={`spec ${t.numeric ? "min-w-[34rem]" : t.head.length > 4 ? "spec-wide min-w-[64rem] whitespace-nowrap" : ""}`}>
        <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r) => (<tr key={r.join("|")}>{r.map((c, i) => i === 0 ? <th key={i} scope="row"><Models text={c} /></th> : <td key={i}><Models text={c} /></td>)}</tr>))}</tbody>
      </table>
      </ScrollArea>
    </div>
  );
}

const useIcons: Record<(typeof uses)[number]["icon"], LucideIcon> = { tower: RadioTower, pole: UtilityPole, plug: PlugZap, zap: Zap, storm: CloudLightning, cable: Cable, chip: CircuitBoard, factory: Factory, fuel: Fuel, water: Droplets, food: Wheat, flame: Flame, building: Building2 };

export function Uses({ className = "", limit }: { className?: string; limit?: number }) {
  return <ul className={className}>{uses.slice(0, limit).map((u) => { const Icon = useIcons[u.icon]; return (<li key={u.name} className="flex items-center gap-4 border-t border-line py-3.5 leading-snug transition-colors duration-150 hover:bg-mist"><Icon aria-hidden className="size-6 flex-none text-red" strokeWidth={1.75} />{u.name}</li>); })}</ul>;
}

/** Tile classes for a list of client tiles: each tile has its own 1px line and neighbours overlap theirs, so an unfinished row never leaves a broken border. */
export const clientGrid = "grid pl-px pt-px [&>li]:-ml-px [&>li]:-mt-px";

/** One client tile, 104px tall: the logo if there is one, else the name in Manrope 700. Screen readers get the full name. */
export function ClientTile({ c }: { c: Client }) {
  const label = c.full ?? c.name;
  if (c.logo) {
    const [file, w, h] = c.logo;
    const r = w / h, width = Math.round(Math.min(120, 60 * r, Math.sqrt(2900 * r))); // the same area, about 2,900 px², for every logo, inside 120 × 60
    return <li className="grid h-[104px] place-items-center border border-line p-3"><Image src={`/logo/clients/${file}.png`} alt={label} width={w} height={h} style={{ width, height: "auto" }} className="max-h-full max-w-full" unoptimized /></li>;
  }
  return <li className="grid h-[104px] place-items-center border border-line p-3 text-center font-display text-[19px] font-bold leading-tight text-[#3e3f45]">{c.full ? <><span aria-hidden="true">{c.name}</span><span className="sr-only">{c.full}</span></> : c.name}</li>;
}

/** The closing band on every page but /contact and /talk-to-our-engineers: the price ask in red, the engineers in the dark half. */
export function ContactBand({ title = "Tell us what you need and we will send a price", text = "Item names and quantities are enough. If you are not sure, send the location, soil type and connected load, and we will work out the list for you.", cta = "Ask for a price" }: { title?: string; text?: string; cta?: string }) {
  return (
    <section className="overflow-hidden border-b border-white/15 bg-storm">
      <div className="wrap grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative -mx-[clamp(1.125rem,3.4vw,3rem)] bg-red px-[clamp(1.125rem,3.4vw,3rem)] py-(--section) text-white lg:mr-0 lg:pr-16 lg:before:absolute lg:before:inset-y-0 lg:before:right-full lg:before:w-screen lg:before:bg-red">
          <h2 className="max-w-[17ch]">{title}</h2>
          <p className="mt-5 max-w-[50ch]">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"><Button href="/contact" variant="white">{cta}</Button><a href={site.mobile.href} className="tap flex items-center gap-2.5 font-semibold underline decoration-2 underline-offset-[6px] hover:no-underline"><Phone aria-hidden className="size-5" />{site.mobile.label}</a></div>
        </div>
        <div className="py-(--section) text-white lg:pl-16">
          <h2 className="max-w-[17ch]">Not sure what you need?</h2>
          <p className="mt-5 max-w-[46ch] text-white/80">Our engineers can work out the electrode, the number of pits and the arrester for your site.</p>
          <div className="mt-8"><Button href="/talk-to-our-engineers" variant="white">Talk to our engineers</Button></div>
        </div>
      </div>
    </section>
  );
}
