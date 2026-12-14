import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowRight, Check, Download } from "lucide-react"
import { ashProducts } from "@/lib/data/ash-products"
import { productGroups } from "@/lib/data/productGroups"
import { productImages } from "@/lib/data/product-images"
import { site } from "@/lib/site"
import ProductDetailClient from "./ProductDetailClient"
import { Label } from "@/components/site/earth-mark"
import { Reveal } from "@/components/motion/reveal"

export function generateStaticParams() {
  return ashProducts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const product = ashProducts.find((p) => p.slug === slug)
  if (!product) return {}
  return { title: product.name, description: product.shortDescription }
}

export default async function ProductDetailPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params
  const product = ashProducts.find((p) => p.slug === slug)
  if (!product) notFound()

  const group = productGroups.find((g) => g.slugs.includes(product.slug))
  const related = (group?.slugs ?? [])
    .filter((s) => s !== product.slug)
    .map((s) => ashProducts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  const image = productImages[product.slug]

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "features", label: "Key features" },
    product.specTables.length > 0 && { id: "specifications", label: "Specifications" },
    product.installationNotes?.length && { id: "installation", label: "Installation" },
  ].filter(Boolean) as { id: string; label: string }[]

  return (
    <>
      {/* Header */}
      <section className="border-b border-line">
        <div className="container-site pb-12 pt-10 lg:pb-16">
          <nav aria-label="Breadcrumb" className="mb-12">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-faint">
              <li><Link href="/" className="hover:text-ink">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/products" className="hover:text-ink">Products</Link></li>
              {group && (
                <>
                  <li aria-hidden="true">/</li>
                  <li><Link href={`/products#${group.id}`} className="hover:text-ink">{group.label}</Link></li>
                </>
              )}
            </ol>
          </nav>

          <div className={`grid gap-10 ${image ? "lg:grid-cols-[1.1fr_1fr] lg:gap-16" : "lg:grid-cols-[1.4fr_1fr] lg:gap-16"}`}>
            <Reveal className="flex flex-col">
              {group && <Label>{group.label}</Label>}
              <h1 className="mt-5 text-[36px] leading-[1.08] text-ink sm:text-[48px] lg:text-[56px]">{product.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{product.shortDescription}</p>

              {product.certifications && product.certifications.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-2">
                  {product.certifications.map((c) => (
                    <li key={c} className="inline-flex items-center gap-1.5 rounded-md border border-si-green/25 bg-surface px-2.5 py-1 text-[13px] font-medium text-si-green">
                      <Check className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href={`/contact?type=quote&product=${encodeURIComponent(product.name)}`} className="btn btn-dark">
                  Request a quote
                </Link>
                <ProductDetailClient productName={product.name} />
              </div>
            </Reveal>

            {image ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-night lg:aspect-auto lg:min-h-[420px]">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" priority />
              </div>
            ) : (
              <aside className="self-start overflow-hidden rounded-2xl border border-line bg-surface">
                <p className="border-b border-line px-6 py-4 text-sm font-medium text-ink-muted">
                  At a glance
                </p>
                <ul className="divide-y divide-line">
                  {product.keyFeatures.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-3 px-6 py-4 text-[15px] leading-relaxed text-ink">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ash-orange" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="container-site grid gap-12 py-14 lg:grid-cols-[220px_1fr] lg:gap-16 lg:py-20">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="text-sm text-ink-faint">On this page</p>
            <ul className="mt-4 space-y-1 border-l border-line">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[15px] text-ink-muted transition-colors hover:border-ash-orange hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-line pt-6">
              <p className="text-[15px] font-medium text-ink">Speak to sales</p>
              <a href={site.phones[1].href} className="mt-1 block text-sm text-ink-muted hover:text-ink">{site.phones[1].display}</a>
              <a href={site.phones[0].href} className="block text-sm text-ink-muted hover:text-ink">{site.phones[0].display}</a>
            </div>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16">
          <Reveal as="section" id="overview" className="scroll-mt-28">
            <h2 className="text-[28px] text-ink">Overview</h2>
            <p className="mt-4 max-w-3xl text-[17px] leading-[1.7] text-ink-muted">{product.fullDescription}</p>
          </Reveal>

          <Reveal as="section" id="features" className="scroll-mt-28">
            <h2 className="text-[28px] text-ink">Key features</h2>
            <ul className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2">
              {product.keyFeatures.map((f) => (
                <li key={f} className="flex gap-3 border-b border-line py-4 text-[15px] leading-relaxed text-ink">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-si-green" strokeWidth={1.5} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          {product.specTables.length > 0 && (
            <Reveal as="section" id="specifications" className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-[28px] text-ink">Technical specifications</h2>
                <Link
                  href={`/contact?type=datasheet&product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink transition-colors hover:text-ash-orange-deep"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> Request datasheet (PDF)
                </Link>
              </div>
              <div className="mt-6 space-y-10">
                {product.specTables.map((table, ti) => (
                  <div key={ti}>
                    {table.title && (
                      <h3 className="mb-3 text-sm font-medium text-ink-muted">
                        {table.title}
                      </h3>
                    )}
                    <div className="overflow-x-auto rounded-xl border border-line bg-surface">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-line bg-surface-alt">
                            {table.columns.map((col) => (
                              <th key={col} scope="col" className="whitespace-nowrap px-4 py-3 text-[13px] font-medium text-ink-muted">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {table.rows.map((row, ri) => (
                            <tr key={ri} className="border-t border-line first:border-0 transition-colors hover:bg-paper">
                              {row.map((cell, ci) =>
                                ci === 0 ? (
                                  <th key={ci} scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-ink">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={ci} className="whitespace-nowrap px-4 py-3 font-mono text-[13px] tabular-nums text-ink">
                                    {cell}
                                  </td>
                                )
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {product.installationNotes && product.installationNotes.length > 0 && (
            <Reveal as="section" id="installation" className="scroll-mt-28">
              <h2 className="text-[28px] text-ink">Installation procedure</h2>
              <ol className="mt-6 border-t border-line">
                {product.installationNotes.map((n, i) => (
                  <li key={i} className="grid grid-cols-[48px_1fr] border-b border-line py-4">
                    <span className="font-mono text-sm tabular-nums text-ink-faint">{i + 1}</span>
                    <span className="text-[15px] leading-relaxed text-ink">{n}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-ink-muted">
                Our teams can carry out the installation for you —{" "}
                <Link href="/services#installation" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ash-orange">
                  see installation services
                </Link>
                .
              </p>
            </Reveal>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface-alt py-20">
          <div className="container-site">
            <h2 className="text-[28px] text-ink">More in {group?.label}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="group flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                    <h3 className="text-lg text-ink">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{p.shortDescription}</p>
                    <ArrowRight className="mt-5 h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
