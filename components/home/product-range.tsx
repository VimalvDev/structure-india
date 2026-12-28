import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { productGroups } from "@/lib/data/product-groups"
import { media, type Media } from "@/lib/data/media"
import MediaSlot from "@/components/shared/media-slot"
import { Label } from "@/components/shared/earth-mark"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

const cards: { id: string; photo: Media; position?: string }[] = [
  // Keeps the electrode tips in the landscape crop on phones
  { id: "earthing-electrodes", photo: media.electrodes, position: "max-sm:object-[50%_18%]" },
  // Centres the air terminal in the portrait crop
  { id: "lightning-protection", photo: media.lightning, position: "object-[78%_center]" },
  { id: "compounds-accessories", photo: media.compounds },
  { id: "conductors-bonding", photo: media.conductors },
]

export default function ProductRange() {
  return (
    <section className="bg-paper pt-24 lg:pt-32">
      <div className="container-site">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Label>01 // Product Architecture</Label>
            <h2 className="mt-5 text-[32px] leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px] lg:text-[56px]">
              Complete grounding and roof-protection systems{" "}
              <span className="text-ink-quiet">engineered for long-term resistance stability.</span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:justify-self-end lg:pb-3">
            <Link href="/products" className="link-arrow">
              Explore full catalogue <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Stagger as="ul" className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ id, photo, position = "" }, i) => (
            <StaggerItem as="li" key={id}>
              <Link href={`/products#${id}`} className="group relative block aspect-[4/3] sm:aspect-[3/4] overflow-hidden rounded-2xl bg-night text-white">
                <MediaSlot
                  media={photo}
                  // Wider than the card: landscape photos are cropped to portrait, so height decides the resolution
                  sizes="(min-width:1024px) 55vw, (min-width:640px) 120vw, 100vw"
                  className={`transition-transform duration-400 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] ${position}`}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                  <div>
                    <span className="font-mono text-[11px] tabular-nums text-white/80" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-xl font-medium leading-tight">{productGroups.find((g) => g.id === id)!.label}</h3>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-white/80 transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
