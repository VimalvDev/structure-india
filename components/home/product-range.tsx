import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { productGroups, getGroupProducts } from "@/lib/data/product-groups"
import { media, type Media } from "@/lib/data/media"
import MediaSlot from "@/components/shared/media-slot"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

const cards: [groupId: string, photo: Media][] = [
  ["earthing-electrodes", media.electrodes],
  ["lightning-protection", media.lightning],
  ["compounds-accessories", media.compounds],
  ["conductors-bonding", media.conductors],
]

export default function ProductRange() {
  return (
    <section className="bg-paper pt-24 lg:pt-32">
      <Reveal className="container-site grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-9">
          <Label>01 // Catalogue</Label>
          <h2 className="mt-5 text-[32px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[56px]">
            Complete grounding and roof-protection systems{" "}
            <span className="text-ink-quiet">engineered for long-term resistance stability.</span>
          </h2>
        </div>
        <div className="lg:col-span-3 lg:justify-self-end lg:pb-3">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border-b border-dashed border-ink/40 pb-1.5 text-sm font-medium uppercase tracking-[0.04em] text-ink transition-colors hover:border-ash-orange"
          >
            <span aria-hidden="true">→</span> Explore full catalogue
          </Link>
        </div>
      </Reveal>

      <Stagger as="ul" className="mt-14 grid grid-cols-2 gap-2 px-3 md:gap-3 md:px-4 lg:grid-cols-4">
        {cards.map(([id, photo]) => {
          const group = productGroups.find((g) => g.id === id)!
          const count = getGroupProducts(group).length
          return (
            <StaggerItem as="li" key={id}>
              <Link
                href={`/products#${id}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-night text-white"
              >
                <MediaSlot
                  media={photo}
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums text-white/60">{String(count).padStart(2, "0")} products</p>
                    <h3 className="mt-1 text-lg leading-tight sm:text-2xl">{group.label}</h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          )
        })}
      </Stagger>
    </section>
  )
}
