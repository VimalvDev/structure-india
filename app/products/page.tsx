import type { Metadata } from "next"
import { productGroups, getGroupProducts } from "@/lib/data/product-groups"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import ProductCard from "@/components/products/product-card"
import { Reveal, Stagger } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Products — Earthing Electrodes, Backfill Compound & Lightning Arresters",
  description:
    "Ash® chemical earthing electrodes, copper bonded rods, copper & G.I. earthing flats, backfill compound, chamber covers, Ash® Stormflash ESE lightning arresters, busbars and exothermic welding kits. Full specifications.",
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Products" }]}
        eyebrow="Product catalogue"
        title="Earthing and lightning protection hardware."
        intro="Engineered and supplied under the Ash® brand by Structure India—covering maintenance-free chemical earthing electrodes, mineral backfill compounds, conductors, and ESE lightning protection systems."
      >
        <nav aria-label="Product groups" className="mt-10">
          <ol className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {productGroups.map((g, i) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="text-ink-muted transition-colors hover:text-ink">
                  <span className="mr-2 font-mono text-[11px] tabular-nums text-black/45">{String(i + 1).padStart(2, "0")}</span>
                  {g.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHeader>

      <div className="container-site py-20 lg:py-28">
        {productGroups.map((group, gi) => {
          const items = getGroupProducts(group)

          return (
            <section key={group.id} id={group.id} className="grid scroll-mt-28 gap-10 border-t border-black/10 pt-10 pb-20 last:pb-0 lg:grid-cols-12 lg:gap-8 lg:pt-12 lg:pb-28">
              <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums text-black/45">{`${String(gi + 1).padStart(2, "0")} // ${String(items.length).padStart(2, "0")} products`}</p>
                  <h2 className="mt-3 text-[32px] leading-[1.03] tracking-[-0.035em] text-ink">{group.label}</h2>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-muted">{group.blurb}</p>
                </div>
              </Reveal>

              <Stagger as="ul" className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:col-span-8">
                {items.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </Stagger>
            </section>
          )
        })}
      </div>

      <CtaBand
        title="Require a complete system"
        titleMuted="bill of materials?"
        body="Share the connected load and site soil conditions. Our engineering desk issues a full BOQ—electrodes, compound, chambers, conductor, and joints—with a formal quotation."
      />
    </>
  )
}
