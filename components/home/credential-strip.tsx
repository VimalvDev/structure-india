import Image from "next/image"
import { clients } from "@/lib/site"

const featured = ["NTPC", "BHEL", "GAIL", "State Bank of India", "Indian Railways", "Tata", "BSNL", "Asian Paints"]
const logos = clients.filter((c) => featured.includes(c.name))

/** Certifications label + client logo marquee. Logos are light artwork, so they are inverted to read on white. */
export default function CredentialStrip() {
  return (
    <section aria-label="Certifications and clients" className="bg-paper">
      <div className="container-site flex flex-col gap-6 border-b border-line py-8 lg:flex-row lg:items-center lg:gap-12">
        <p className="max-w-[17rem] shrink-0 text-xs font-medium uppercase leading-relaxed tracking-[0.06em] text-ink-muted">
          Specified across India · ISO 9001:2015 · CPRI · RDSO
        </p>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Two copies of the row; -50% translate makes the loop seamless (spacing is padding, not gap) */}
          <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...logos, ...logos].map((c, i) => (
              <li key={`${c.name}-${i}`} aria-hidden={i >= logos.length || undefined} className="shrink-0 pr-12 sm:pr-16">
                <div className="relative h-14 w-24">
                  <Image
                    src={encodeURI(c.logo)}
                    alt={i < logos.length ? c.name : ""}
                    fill
                    sizes="96px"
                    className="object-contain opacity-55 grayscale invert"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
