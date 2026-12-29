import { Download, FileText, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { accessories, categories, image, relatedTo, type Product } from "@/lib/products";
import { catalogues, site } from "@/lib/site";
import { Gallery } from "./Gallery";
import { MobileBar } from "./MobileBar";
import { BrandName, Breadcrumb, Button, ContactBand, ProductTile, Specs } from "./ui";

export function ProductView({ p }: { p: Product }) {
  const cat = categories.find((c) => c.id === p.category)!;
  // Two printed catalogues: electrodes, and Stormflash with the counter. Everything else has a datasheet on request.
  const [electrodePdf, stormflashPdf] = catalogues;
  const pdf = p.category === "earthing" ? electrodePdf : p.category === "lightning" && p.slug !== "passive-lightning-arrester" ? stormflashPdf : undefined;
  const actions = (
    <div id="product-actions" className="flex flex-wrap gap-3">
      <Button href={`/contact?product=${p.slug}`}>Ask for a price</Button>
      {pdf ? <Button href={pdf.file} download variant="line"><Download aria-hidden />Catalogue (PDF)</Button> : <Button href={`/contact?type=datasheet&product=${p.slug}`} variant="line"><FileText aria-hidden />Ask for datasheet</Button>}
    </div>
  );
  return (
    <>
      <div className="wrap py-7"><Breadcrumb items={[["Products", "/products"], [cat.short, `/products#${cat.id}`], [p.name]]} /></div>
      {p.items ? (
        <div className="wrap pb-14">
          <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div><h1><BrandName name={p.name} /></h1><p className="mt-5 max-w-[60ch] text-lg text-muted">{p.summary}</p>{p.overview && <p className="mt-4 max-w-[66ch] text-muted">{p.overview}</p>}</div>
            <div className="lg:justify-self-end">{actions}</div>
          </div>
          <h2 className="sr-only">{p.itemsTitle}</h2>
          <ul className={`mt-11 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 ${p.items === accessories ? "sm:grid-cols-3 lg:grid-cols-5" : "lg:grid-cols-3"}`}>
            {p.items.map((a) => (
              <li key={a.id} id={a.id} className="flex scroll-mt-28 flex-col target:outline-2 target:outline-offset-8 target:outline-red">
                <span className="block bg-mist"><Image src={image(a.image)} alt={a.name} width={820} height={820} sizes="(min-width:1024px) 24vw, 50vw" className="aspect-square w-full object-contain" /></span>
                <h3 className="mt-4 text-[1.3rem]">{a.name}</h3>{a.note && <p className="mt-0.5 text-base font-medium">{a.note}</p>}
                <p className="mb-3 mt-1.5 text-base leading-snug text-muted">{a.text}</p>
                <p className="mt-auto"><Link href={`/contact?item=${a.id}`} className="link">Ask for a price<span className="sr-only"> for {a.name}</span></Link></p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="wrap grid gap-x-16 gap-y-9 pb-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <Gallery p={p} />
          <div>
            <h1 className="text-[clamp(2.3rem,1.5rem+2.6vw,3.4rem)]"><BrandName name={p.name} /></h1>
            {p.model && <p className="mt-3 text-lg font-medium text-red-dark">{p.model}</p>}
            <p className="mt-5 max-w-[56ch] text-lg text-muted">{p.summary}</p>
            {p.key && <table className="spec mt-7"><tbody>{p.key.map(([k, v]) => <tr key={k}><th scope="row" className="w-[46%] !font-normal text-muted">{k}</th><td className="font-semibold">{v}</td></tr>)}</tbody></table>}
            <div className="mt-8">{actions}</div>
            <p className="mt-6 flex items-center gap-2.5"><Phone aria-hidden className="size-5 text-red" /><a className="font-semibold hover:underline" href={site.mobile.href}>{site.mobile.label}</a></p>
          </div>
        </div>
      )}
      {!p.items && p.overview && p.features && (
        <div className="border-t border-line">
          <div className="wrap grid gap-x-16 gap-y-9 py-14 lg:grid-cols-2 lg:py-16">
            <div><h2 className="text-[2rem]">What it does</h2><p className="mt-4 max-w-[62ch] text-muted">{p.overview}</p></div>
            <div className="lg:mt-2">
              <ul>{p.features.map((f) => <li key={f} className="border-b border-line py-3 first:border-t">{f}</li>)}</ul>
              {p.list && <><h3 className="mt-10">{p.list.title}</h3><ul className="mt-4">{p.list.items.map((f) => <li key={f} className="border-b border-line py-3 first:border-t">{f}</li>)}</ul></>}
            </div>
          </div>
        </div>
      )}
      {p.slug === "chemical-earthing-electrode" && <div className="overflow-hidden border-t border-line"><div className="wrap pb-6 pt-14"><h2 className="text-[2rem]">Cut open</h2><p className="mt-3 max-w-[70ch] text-muted">From the left: inner pipe (D1), gel compound (C.C.M.), outer pipe (D2), cap and terminal.</p><Image src="/img/products/electrode-cut.webp" alt="Ash electrode cut open: inner pipe, gel compound, printed outer pipe, green cap and two-hole terminal" width={2400} height={376} sizes="100vw" className="mt-4 h-auto w-full max-w-none max-md:w-[190%]" /></div></div>}
      {p.tables && <div className="bg-mist"><div className="wrap space-y-12 py-14 lg:py-16">{p.tables.map((t) => <Specs key={t.title} t={t} />)}</div></div>}
      {p.install && (
        <div className="wrap grid gap-x-16 gap-y-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:py-20">
          <Image src="/img/pit-section.webp" alt="Section through an Ash earth pit: electrode in backfill compound, chamber and cover on top, earth strip leading out" width={1200} height={1372} sizes="(min-width:1024px) 42vw, 100vw" className="h-auto w-full max-w-[36rem]" />
          <div><h2>Installing it</h2>
            <ol className="mt-7">{p.install.map((s, i) => <li key={s} className="grid grid-cols-[2.4rem_1fr] border-t border-line py-4"><span className="text-[1.7rem] font-semibold leading-none text-red [font-stretch:80%]">{i + 1}</span><span className="max-w-[58ch]">{s}</span></li>)}</ol>
            <p className="mt-6"><Link className="link" href="/services#installation">Have our team install it</Link></p></div>
        </div>
      )}
      <div className="border-t border-line"><div className="wrap py-14 lg:py-16"><h2 className="text-[2rem]">Used with this</h2><ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4">{relatedTo(p).map((r) => <li key={r.slug}><ProductTile p={r} /></li>)}</ul></div></div>
      <ContactBand title={`Need a price for ${p.name}?`} text="Send the model and quantity. Test certificates come with the material, and datasheets are free to ask for." image={p.items ? undefined : p.image === "electrode-top" ? "electrode" : p.image} />
      <MobileBar slug={p.slug} />
    </>
  );
}
