import Link from "next/link"
import { credentials } from "@/lib/site"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

export default function CredentialStrip() {
  return (
    <section className="border-b border-line bg-surface" aria-label="Certifications and test reports">
      <div className="container-site flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm text-ink-faint">Certified and independently tested</p>
        <Stagger as="ul" className="flex flex-wrap gap-x-8 gap-y-2">
          {credentials.map((c) => (
            <StaggerItem as="li" key={c.code} className="flex items-center gap-2 text-[15px] font-medium text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-si-green" aria-hidden="true" />
              {c.code}
            </StaggerItem>
          ))}
        </Stagger>
        <Link href="/certifications" className="link-arrow shrink-0 text-sm">
          View certificates
        </Link>
      </div>
    </section>
  )
}
