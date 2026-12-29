import { Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand, PageHead, ProductTile, Tile } from "@/components/ui";
import { accessories, byCategory, categories, joints, onRequest } from "@/lib/products";
import { catalogues } from "@/lib/site";
import { GroupBar } from "@/components/GroupBar";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { title: "Products", description: "Ash chemical earthing electrodes, copper bonded rods, backfill compound, Ash Stormflash ESE arresters, flash counters, clamps, flanges, pit covers and exothermic weld joints." };

export default function Products() {
  return (
    <PageTransition>
      <PageHead title="Products" text="Ash earthing electrodes, lightning arresters and accessories, made in Ghaziabad. Send the names and quantities for a price." crumb={[["Products"]]} art="4way" artClass="!w-[25rem]">
        <ul className="flex flex-wrap gap-x-7 gap-y-3">{catalogues.map((d) => <li key={d.file}><a href={d.file} download className="flex items-center gap-2.5 font-semibold underline decoration-2 underline-offset-[6px] hover:no-underline"><Download aria-hidden className="size-5" />{d.name}</a></li>)}</ul>
      </PageHead>
      <div>
      <GroupBar />
      <div className="wrap">
        {categories.map((c) => (
          <section key={c.id} id={c.id} className="border-b border-line py-14 last:border-0 lg:py-20">
            <h2 className="max-w-[26ch]">{c.name}</h2>
            {c.id !== "accessories" ? (
              <ul className={`mt-9 grid grid-cols-2 gap-x-6 gap-y-10 ${byCategory(c.id).length === 3 ? "sm:grid-cols-3" : "lg:grid-cols-4"}`}>{byCategory(c.id).map((p) => <li key={p.slug}><ProductTile p={p} /></li>)}</ul>
            ) : (
              <>
                <div className="mt-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"><h3 className="text-[1.6rem]">Clamps, flanges and insulators</h3><Link href="/products/earthing-accessories" className="link">Details of each item</Link></div>
                <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 xs:grid-cols-3 lg:grid-cols-5">{accessories.map((a) => <li key={a.id}><Tile href={`/products/earthing-accessories#${a.id}`} image={a.image} name={a.name} text={a.note} small /></li>)}</ul>
                <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"><h3 className="text-[1.6rem]">Exothermic welding material</h3><Link href="/products/exothermic-welding-material" className="link">Mould, powder and joints</Link></div>
                <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 xs:grid-cols-3 lg:grid-cols-6">{joints.map((a) => <li key={a.id}><Tile href={`/products/exothermic-welding-material#${a.id}`} image={a.image} name={a.name} small /></li>)}</ul>
                <div className="mt-14 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"><h3 className="text-[1.6rem]">HDPE earth pit covers</h3><Link href="/products/earthing-pit-chamber-cover" className="link">Sizes and load</Link></div>
                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 xs:grid-cols-3">{[["pitround", "Round"], ["pittall", "Tall round, with cable opening"], ["pitbox", "Rectangular"]].map(([i, n]) => <li key={i}><Tile href="/products/earthing-pit-chamber-cover" image={i} name={n} /></li>)}</ul>
              </>
            )}
          </section>
        ))}
        <section className="grid gap-x-16 gap-y-5 border-t border-line pb-20 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"><h2 className="text-[1.6rem]">Also supplied on request</h2><ul className="gap-x-10 sm:columns-2">{onRequest.map((o) => <li key={o} className="break-inside-avoid border-t border-line py-3">{o}</li>)}</ul></section>
      </div>
      </div>
      <ContactBand />
    </PageTransition>
  );
}
