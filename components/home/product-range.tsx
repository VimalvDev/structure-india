import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { productGroups, getGroupProducts } from "@/lib/data/product-groups"
import { shortProductName } from "@/lib/data/products"
import SectionHeading from "@/components/shared/section-heading"
import RevealImage from "@/components/motion/reveal-image"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export default function ProductRange() {
  const [lead, ...rest] = productGroups
  const leadProducts = getGroupProducts(lead)

  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          align="split"
          eyebrow="Product range"
          title="Everything in a working earth pit, and on the roof above it"
          intro="Fourteen products in four groups, from the electrode in the ground to the air terminal on the roof. Each has a full spec sheet."
          action={
            <Link href="/products" className="link-arrow">
              Browse the catalogue
            </Link>
          }
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          {/* Lead group with photo */}
          <Reveal className="lg:col-span-7">
            <Link
              href={`/products#${lead.id}`}
              className="group relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-2xl bg-night p-6 text-dim sm:p-8"
            >
              <RevealImage
                src="/img/hero-image.png"
                alt="Ash copper and G.I. gel earthing electrodes at an industrial site"
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-[50%_35%] transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" aria-hidden="true" />
              <div className="relative">
                <p className="text-sm text-dim-2">{leadProducts.length} products</p>
                <h3 className="mt-2 text-[32px] leading-tight">{lead.label}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-dim-2">{lead.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {leadProducts.map((p) => (
                    <li key={p.slug} className="rounded-md border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[13px] text-dim">
                      {shortProductName(p.name)}
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </Reveal>

          {/* Remaining groups */}
          <Stagger className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface lg:col-span-5">
            {rest.map((g) => (
              <StaggerItem key={g.id} className="p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl text-ink">{g.label}</h3>
                  <Link href={`/products#${g.id}`} className="shrink-0 text-sm text-ink-faint transition-colors hover:text-ink">
                    View group
                  </Link>
                </div>
                <ul className="mt-4 space-y-1">
                  {getGroupProducts(g).map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="group -mx-2 flex items-center justify-between rounded-md px-2 py-2 text-[15px] text-ink-muted transition-colors duration-150 hover:bg-surface-alt hover:text-ink"
                      >
                        {shortProductName(p.name)}
                        <ArrowRight
                          className="h-4 w-4 -translate-x-1 text-ink-faint opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
