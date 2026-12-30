import { FileText, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Faqs } from "./Faqs";
import { JointFinder } from "./JointFinder";
import { accessories, categories, relatedTo, weld, weldKit, type Product } from "@/lib/products";
import { site } from "@/lib/site";
import { Gallery } from "./Gallery";
import { MobileBar } from "./MobileBar";
import { BrandName, Breadcrumb, Button, ContactBand, ItemCard, Models, PageHead, ProductTile, Specs } from "./ui";

const Steps = ({ steps }: { steps: string[] }) => <ol className="mt-7">{steps.map((s, i) => <li key={s} className="grid grid-cols-[2.4rem_1fr] border-t border-line py-4"><span className="font-display text-h3 font-semibold leading-none text-red">{i + 1}</span><span className="max-w-[58ch]">{s}</span></li>)}</ol>;

export function ProductView({ p }: { p: Product }) {
  const cat = categories.find((c) => c.id === p.category)!;
  const crumb: [string, string?][] = [["Products", "/products"], [cat.short, `/products#${cat.id}`], [p.name]];
  const actions = (
    <div id="product-actions" className="flex flex-wrap gap-3">
      <Button href={`/contact?product=${p.slug}`}>Ask for a price</Button>
      <Button href={`/contact?type=datasheet&product=${p.slug}`} variant="line"><FileText aria-hidden />Ask for datasheet</Button>
      <p className="basis-full pt-1"><Link href="/talk-to-our-engineers" className="link">Talk to our engineers</Link></p>
    </div>
  );
  return (
    <>
      {p.slug === "exothermic-welding-material" ? (
        <>
          <PageHead title={<BrandName name={p.name} />} text={p.summary} crumb={crumb} art={p.image}>{actions}</PageHead>
          <JointFinder />
          <div className="border-t border-line"><div className="wrap section">
            <h2>What is in the kit</h2>
            <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">{weldKit.map((k) => <ItemCard key={k.id} a={k} ask={false} />)}</ul>
            <p className="mt-9 max-w-[62ch] text-muted">The kit also has starting powder, steel discs, a flint igniter and cleaning tools.</p>
          </div></div>
          <div className="bg-mist"><div className="wrap py-14 lg:py-16"><Specs t={weld.sizes} /></div></div>
          <div className="wrap grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:py-20">
            <div><h2>Making a joint</h2><p className="mt-6 max-w-[48ch] border-l-4 border-red pl-5">{weld.safety}</p></div>
            <Steps steps={weld.steps} />
          </div>
          <section className="border-t border-line"><div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"><h2>Common questions</h2><Faqs items={weld.faqs} /></div></section>
        </>
      ) : <><div className="wrap py-7"><Breadcrumb items={crumb} /></div>{p.items ? (
        <div className="wrap pb-14">
          <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div><h1><BrandName name={p.name} /></h1><p className="mt-5 max-w-[60ch] text-lg text-muted">{p.summary}</p>{p.overview && <p className="mt-4 max-w-[66ch] text-muted">{p.overview}</p>}</div>
            <div className="lg:justify-self-end">{actions}</div>
          </div>
          <h2 className="sr-only">{p.itemsTitle}</h2>
          <ul className={`mt-11 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 ${p.items === accessories ? "sm:grid-cols-3 lg:grid-cols-5" : "lg:grid-cols-3"}`}>
            {p.items.map((a) => <ItemCard key={a.id} a={a} />)}
          </ul>
        </div>
      ) : (
        <div className="wrap grid gap-x-16 gap-y-9 pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <Gallery p={p} />
          <div>
            <h1><BrandName name={p.name} /></h1>
            {p.model && <p className="mt-3 text-lg font-medium text-red-dark"><Models text={p.model} /></p>}
            <p className="mt-5 max-w-[56ch] text-lg text-muted">{p.summary}</p>
            {p.key && <table className="spec mt-7"><tbody>{p.key.map(([k, v]) => <tr key={k}><th scope="row" className="w-[46%] !font-normal text-muted">{k}</th><td className="font-semibold"><Models text={v} /></td></tr>)}</tbody></table>}
            <div className="mt-8">{actions}</div>
            <p className="mt-6 flex items-center gap-2.5"><Phone aria-hidden className="size-5 text-red" /><a className="tap font-semibold hover:underline" href={site.mobile.href}>{site.mobile.label}</a></p>
          </div>
        </div>
      )}</>}
      {!p.items && p.overview && p.features && (
        <div className="border-t border-line">
          <div className="wrap grid gap-x-16 gap-y-9 py-14 lg:grid-cols-2 lg:py-16">
            <div><h2>What it does</h2>{p.overview.split("\n\n").map((t) => <p key={t} className="mt-4 max-w-[62ch] text-muted">{t}</p>)}</div>
            <div className="lg:mt-2">
              {p.featuresTitle && <h3 className="mb-4">{p.featuresTitle}</h3>}
              <ul>{p.features.map((f) => <li key={f} className="border-b border-line py-3 first:border-t"><Models text={f} /></li>)}</ul>
              {p.list && <><h3 className="mt-10">{p.list.title}</h3><ul className="mt-4">{p.list.items.map((f) => <li key={f} className="border-b border-line py-3 first:border-t"><Models text={f} /></li>)}</ul></>}
            </div>
          </div>
        </div>
      )}
      {p.slug === "chemical-earthing-electrode" && <div className="overflow-hidden border-t border-line"><div className="wrap pb-6 pt-14"><h2>Cut open</h2><p className="mt-3 max-w-[70ch] text-muted">From the left: inner pipe (D1), gel compound (C.C.M.), outer pipe (D2), cap and terminal.</p><Image src="/img/products/electrode-cut.webp" alt="Ash electrode cut open: inner pipe, gel compound, printed outer pipe, green cap and two-hole terminal" width={2400} height={376} sizes="100vw" className="mt-4 h-auto w-full" /></div></div>}
      {p.tables && <div className="bg-mist"><div className="wrap space-y-12 py-14 lg:py-16">{p.tables.map((t) => <Specs key={t.title} t={t} />)}</div></div>}
      {p.install && (() => {
        const fitting = <div><h2>{p.installTitle ?? "Installing it"}</h2><Steps steps={p.install} /><p className="mt-6"><Link className="link" href="/services#installation">Have our team install it</Link></p></div>;
        // A product that moves has no permanent pit: its moving steps sit beside the fitting steps instead of the pit picture.
        return p.moving ? (
          <div className="wrap grid gap-x-16 gap-y-12 py-14 lg:grid-cols-2 lg:py-20">{fitting}<div><h2>{p.moving.title}</h2><Steps steps={p.moving.steps} /></div></div>
        ) : (
          <div className="wrap grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:py-20">
            <Image src="/img/pit-section.webp" alt="Section through an Ash earth pit: electrode in backfill compound, chamber and cover on top, earth strip leading out" width={1200} height={1372} sizes="(min-width:1024px) 42vw, 100vw" className="h-auto w-full max-w-[36rem]" />
            {fitting}
          </div>
        );
      })()}
      {p.note && <div className="border-t border-line"><div className="wrap py-10"><p className="max-w-[72ch] text-muted">{p.note.text.split(p.note.link[0]).map((t, k) => <span key={k}>{k > 0 && <Link href={p.note!.link[1]} className="link">{p.note!.link[0]}</Link>}{t}</span>)}</p></div></div>}
      <div className="border-t border-line"><div className="wrap py-14 lg:py-16"><h2>Used with this</h2><ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">{relatedTo(p).map((r) => <li key={r.slug}><ProductTile p={r} /></li>)}</ul></div></div>
      <ContactBand title={p.askTitle ?? `Need a price for ${p.name}?`} text={p.ask} />
      <MobileBar slug={p.slug} />
    </>
  );
}
