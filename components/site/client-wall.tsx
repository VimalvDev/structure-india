import Image from "next/image"
import { clients } from "@/lib/site"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

/** Client logos are white artwork on transparent PNGs, so they sit on the night surface. */
export default function ClientWall({ showSector = false }: { showSector?: boolean }) {
  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/[0.06] sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((c) => (
        <StaggerItem
          as="li"
          key={c.name}
          className="group flex flex-col items-center justify-center bg-night px-4 py-6 transition-colors duration-150 hover:bg-night-2"
        >
          <div className="relative h-24 w-full max-w-[180px] sm:h-28">
            <Image
              src={encodeURI(c.logo)}
              alt={c.name}
              fill
              sizes="180px"
              className="object-contain opacity-70 transition-opacity duration-150 group-hover:opacity-100"
            />
          </div>
          {showSector && (
            <p className="mt-2 text-center">
              <span className="block text-sm font-medium text-dim">{c.name}</span>
              <span className="block text-[13px] text-dim-3">{c.sector}</span>
            </p>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  )
}
