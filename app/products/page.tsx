import type { Metadata } from "next"
import { productGroups, getGroupProducts } from "@/lib/data/product-groups"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import ProductCard from "@/components/products/product-card"
import { Reveal, Stagger } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Products — Earthing Electrodes, Backfill Compound & Lightning Arresters",
  description:
    "Ash gel earthing electrodes, copper bonded rods, backfill compound, chamber covers, Stormflash ESE lightning arresters, busbars and exothermic welding kits. Full specifications.",
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Products" }]}
        eyebrow="Ash product catalogue"
        title="Earthing and lightning protection products"
        intro="Every part of an earthing or lightning protection system, made to IS 3043 and the relevant international standards. Open a product for dimensions, ratings and installation notes."
      />

      {/* Group jump nav */}
      <div className="sticky top-16 z-30 border-b border-line bg-paper/90 backdrop-blur-md lg:top-[72px]">
        <nav aria-label="Product groups" className="container-site flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {productGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="shrink-0 rounded-md px-3 py-2 text-[15px] text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
            >
              {g.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container-site space-y-24 py-20 lg:space-y-32 lg:py-28">
        {productGroups.map((group) => {
          const items = getGroupProducts(group)

          return (
            <section key={group.id} id={group.id} className="scroll-mt-36 grid gap-10 lg:grid-cols-12 lg:gap-8">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-40">
                  <p className="text-sm text-ink-faint">{items.length} products</p>
                  <h2 className="mt-2 text-[32px] leading-tight text-ink">{group.label}</h2>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-muted">{group.blurb}</p>
                </div>
              </Reveal>

              <Stagger as="ul" className="grid items-start gap-4 sm:grid-cols-2 lg:col-span-8">
                {items.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </Stagger>
            </section>
          )
        })}
      </div>

      <CtaBand
        title="Need a bill of materials"
        titleMuted="for a whole system?"
        body="Tell us what you are earthing and the soil conditions. We send a complete list of electrodes, compound bags, covers, conductor and joints with a quotation."
      />
    </>
  )
}
