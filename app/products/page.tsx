import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"
import { ashProducts } from "@/lib/data/ash-products"
import { productGroups } from "@/lib/data/productGroups"
import { productImages } from "@/lib/data/product-images"
import PageHeader from "@/components/site/page-header"
import CtaBand from "@/components/site/cta-band"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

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
          const items = group.slugs
            .map((slug) => ashProducts.find((p) => p.slug === slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p))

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
                {items.map((p) => {
                  const img = productImages[p.slug]
                  return (
                    <StaggerItem as="li" key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                      >
                        {img && (
                          <div className="relative aspect-[16/9] overflow-hidden bg-night">
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
                              className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                            />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-6">
                          <h3 className="text-lg leading-snug text-ink">{p.name}</h3>
                          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{p.shortDescription}</p>
                          <div className="mt-6 flex items-center justify-between gap-3 text-sm">
                            <span className="text-ink-faint">
                              {p.certifications?.[0] ?? `${p.specTables.length} spec table${p.specTables.length === 1 ? "" : "s"}`}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-ink">
                              Specs
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </StaggerItem>
                  )
                })}
              </Stagger>
            </section>
          )
        })}
      </div>

      <CtaBand
        title="Need a bill of materials for a whole system?"
        body="Tell us what you are earthing and the soil conditions. We send a complete list of electrodes, compound bags, covers, conductor and joints with a quotation."
      />
    </>
  )
}
