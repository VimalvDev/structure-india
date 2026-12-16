import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { ArrowUpRight, Check } from "lucide-react"
import { products, getProduct } from "@/lib/data/products"
import { getGroupForProduct, getGroupProducts } from "@/lib/data/product-groups"
import { productImages } from "@/lib/data/product-images"
import { Label } from "@/components/shared/earth-mark"
import CallbackButton from "@/components/products/callback-button"
import SectionNav from "@/components/products/section-nav"
import ScrollProgress from "@/components/motion/scroll-progress"
import { Reveal, Stagger } from "@/components/motion/reveal"
import ProductCard from "@/components/products/product-card"
import MobilePair from "@/components/shared/mobile-pair"
import CtaBand from "@/components/shared/cta-band"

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

      {/* Header: specification-sheet split */}
      <section className="border-b border-black/10">
        <div className="container-site grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5F4F1] lg:col-span-6 lg:self-start">
            {image ? (
              <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" loading="eager" fetchPriority="high" />
            ) : (
              <span className="absolute inset-0 grid place-items-center px-8 text-center font-mono text-sm uppercase tracking-[0.14em] text-black/30">
                {product.code}
              </span>
            )}
          </div>

          <div className="flex flex-col lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-10">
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
            <Label>{group ? `${group.label} // ${product.code}` : product.code}</Label>
            <h1 className="mt-5 text-[36px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[44px] lg:text-[52px]">{product.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">{product.shortDescription}</p>

            <dl className="mt-8 divide-y divide-black/10 border-y border-black/10">
              {product.keySpecs.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="text-right font-mono text-sm tabular-nums text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>

            {product.certifications && product.certifications.length > 0 && (
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-black/45">
                {product.certifications.join(" · ")}
              </p>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={`/contact?type=quote&product=${encodeURIComponent(product.name)}`} className="btn btn-dark">
                Request technical quotation <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href={`/contact?type=datasheet&product=${encodeURIComponent(product.name)}`} className="btn btn-outline">
                Request datasheet &amp; test reports
              </Link>
            </div>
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
              <div className="mt-5"><CallbackButton productName={product.name} /></div>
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
              <h2 className="text-[28px] text-ink">Technical specifications</h2>
              <div className="mt-6 space-y-10">
                {product.specTables.map((table, ti) => (
                  <div key={ti}>
                    {table.title && (
                      <h3 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-black/45">
                        {table.title}
                      </h3>
                    )}
                    <div className="slim-scroll overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-black/20">
                            {table.columns.map((col) => (
                              <th key={col} scope="col" className="whitespace-nowrap px-4 py-3 align-bottom font-mono text-[11px] font-medium uppercase lg:whitespace-normal lg:px-3 tracking-[0.1em] text-black/45">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {table.rows.map((row, ri) => (
                            <tr key={ri} className={`border-t border-black/10 transition-colors first:border-0 hover:bg-[#F6F5F2] ${ri === table.highlightRow ? "bg-[#F6F5F2] font-semibold" : ""}`}>
                              {row.map((cell, ci) =>
                                ci === 0 ? (
                                  <th key={ci} scope="row" className="whitespace-nowrap px-4 py-3 align-top lg:px-3 font-mono text-[13px] font-medium tabular-nums text-ink">
                                    {cell}
                                  </th>
                                ) : (
                                  <td key={ci} className="whitespace-nowrap px-4 py-3 align-top font-mono text-[13px] tabular-nums text-ink lg:whitespace-normal lg:px-3">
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
        <section className="border-t border-black/10 py-20 lg:py-28">
          <div className="container-site">
            <h2 className="text-[28px] text-ink">More in {group?.label}</h2>
            <Stagger as="ul" className={`mt-10 grid gap-x-8 gap-y-14 ${related.length === 2 ? "grid-cols-1 md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <CtaBand
        title="Specifying this for a"
        titleMuted="project or tender?"
        body="Share the site location, connected load, or tender BOQ. Our engineering desk issues a formal technical proposal with datasheets, test reports, and audit-ready compliance documentation."
        action={{ label: "Request technical quotation", href: `/contact?type=quote&product=${encodeURIComponent(product.name)}` }}
      />
    </>
  )
}
