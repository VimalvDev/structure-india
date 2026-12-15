import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import type { Product } from "@/lib/data/products"
import { productImages } from "@/lib/data/product-images"
import { StaggerItem } from "@/components/motion/reveal"

/** Catalogue card. Render inside a <Stagger as="ul">. */
export default function ProductCard({ product }: { product: Product }) {
  const img = productImages[product.slug]
  const meta =
    product.certifications?.[0] ??
    `${product.specTables.length} spec table${product.specTables.length === 1 ? "" : "s"}`

  return (
    <StaggerItem as="li" lift>
      <Link
        href={`/products/${product.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface transition-[background-color,box-shadow] duration-200 hover:bg-surface-alt"
      >
        {img && (
          <div className="relative aspect-[16/9] overflow-hidden bg-night">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg leading-snug text-ink">{product.name}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{product.shortDescription}</p>
          <div className="mt-6 flex items-center justify-between gap-3 text-sm">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] tabular-nums text-black/45">{meta}</span>
            <span className="inline-flex items-center gap-1 font-medium text-ink">
              Specs
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </StaggerItem>
  )
}
