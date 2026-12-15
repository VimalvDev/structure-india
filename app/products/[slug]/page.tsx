import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowRight, Check, Download } from "lucide-react"
import { products, getProduct } from "@/lib/data/products"
import { getGroupForProduct, getGroupProducts } from "@/lib/data/product-groups"
import { productImages } from "@/lib/data/product-images"
import { site } from "@/lib/site"
import { Label } from "@/components/shared/earth-mark"
import CallbackButton from "@/components/products/callback-button"
import SectionNav from "@/components/products/section-nav"
import ScrollProgress from "@/components/motion/scroll-progress"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import MobilePair from "@/components/shared/mobile-pair"

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return { title: product.name, description: product.shortDescription }
}

export default async function ProductDetailPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const group = getGroupForProduct(product.slug)
  const related = group ? getGroupProducts(group).filter((p) => p.slug !== product.slug) : []
  const image = productImages[product.slug]

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "features", label: "Key features" },
    product.specTables.length > 0 && { id: "specifications", label: "Specifications" },
    product.installationNotes?.length && { id: "installation", label: "Installation" },
  ].filter(Boolean) as { id: string; label: string }[]

  return (
    <>
      <ScrollProgress />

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
              <h1 className="mt-5 text-[36px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[48px] lg:text-[56px]">{product.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{product.shortDescription}</p>

              {product.certifications && product.certifications.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-2">
                  {product.certifications.map((c) => (
                    <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-si-green/[0.08] px-3 py-1 text-[13px] font-medium text-si-green">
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
                <CallbackButton productName={product.name} />
              </div>
            </Reveal>

            {image ? (
              <div className="relative aspect-[4/3] overflow-hidden bg-night lg:aspect-auto lg:min-h-[420px]">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" loading="eager" fetchPriority="high" />
              </div>
            ) : (
              <aside className="self-start bg-[#F6F5F2]">
                <p className="border-b border-line px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-black/45">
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
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/45">On this page</p>
            <SectionNav sections={sections} />
            <div className="mt-10 border-t border-line pt-6">
              <p className="text-[15px] font-medium text-ink">Engineering &amp; sales desk</p>
              <p className="mt-1 text-sm text-ink-muted">
                <MobilePair linkClassName="hover:text-ink" />
              </p>
              <a href={site.phones[0].href} className="block text-sm tabular-nums text-ink-muted hover:text-ink">{site.phones[0].display}</a>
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
                      <h3 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-black/45">
                        {table.title}
                      </h3>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-line-strong">
                            {table.columns.map((col) => (
                              <th key={col} scope="col" className="whitespace-nowrap px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-black/45">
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
                    <span className="pt-0.5 font-mono text-[11px] tabular-nums tracking-[0.14em] text-black/45">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[15px] leading-relaxed text-ink">{n}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-ink-muted">
                Turnkey installation by in-house execution teams is available —{" "}
                <Link href="/services#installation" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ash-orange">
                  view installation services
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
            <Stagger as="ul" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <StaggerItem as="li" key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="group flex h-full flex-col bg-paper p-6 transition-colors duration-200 hover:bg-surface">
                    <h3 className="text-lg text-ink">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{p.shortDescription}</p>
                    <ArrowRight className="mt-5 h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  )
}
