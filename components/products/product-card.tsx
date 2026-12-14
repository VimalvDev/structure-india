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
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
      >
        {img && (
          <div className="relative aspect-[16/9] overflow-hidden bg-night">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg leading-snug text-ink">{product.name}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{product.shortDescription}</p>
          <div className="mt-6 flex items-center justify-between gap-3 text-sm">
            <span className="text-ink-faint">{meta}</span>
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
