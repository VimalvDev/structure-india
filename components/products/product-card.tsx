import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Product } from "@/lib/data/products"
import { productImages } from "@/lib/data/product-images"
import { StaggerItem } from "@/components/motion/reveal"

/** Borderless catalogue item. Render inside a <Stagger as="ul">. */
export default function ProductCard({ product }: { product: Product }) {
  const img = productImages[product.slug]

  return (
    <StaggerItem as="li">
      <Link href={`/products/${product.slug}`} className="group flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F5F4F1]">
          {img ? (
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
            />
          ) : (
            <span className="absolute inset-0 grid place-items-center px-6 text-center font-mono text-[13px] uppercase tracking-[0.14em] text-black/30 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]">
              {product.code}
            </span>
          )}
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums text-black/45">{product.code}</p>
        <h3 className="mt-2 text-lg leading-snug text-ink">{product.name}</h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{product.shortDescription}</p>
        <p className="mt-4 font-mono text-xs tabular-nums text-black/55">
          {product.keySpecs.slice(0, 2).map((s) => s.value).join(" · ")}
        </p>
        <span className="link-arrow mt-5 self-start">
          View specifications <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
    </StaggerItem>
  )
}
