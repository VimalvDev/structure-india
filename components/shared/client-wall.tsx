import Image from "next/image"
import { clients } from "@/lib/site"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

/**
 * Client logos are light artwork on transparent PNGs, so they sit on the night surface.
 * No boxes: each logo gets the same contain-fit area so mixed square/wide marks read at one optical size.
 */
export default function ClientWall({ showSector = false }: { showSector?: boolean }) {
  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((c) => (
        <StaggerItem as="li" key={c.name} className="group flex flex-col items-center text-center">
          <div className="relative h-20 w-full max-w-[140px]">
            <Image
              src={encodeURI(c.logo)}
              alt={c.name}
              fill
              sizes="140px"
              className="object-contain opacity-65 grayscale transition-opacity duration-150 group-hover:opacity-100"
            />
          </div>
          {showSector && (
            <p className="mt-4">
              <span className="block text-sm font-medium text-dim">{c.name}</span>
              <span className="block text-[13px] text-dim-3">{c.sector}</span>
            </p>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  )
}
