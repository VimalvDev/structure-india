import Link from "next/link"
import Image from "next/image"
import { productGroups } from "@/lib/data/product-groups"
import { site } from "@/lib/site"
import EarthMark from "@/components/shared/earth-mark"

const company = [
  { label: "About", href: "/about" },
  { label: "Clients", href: "/clients" },
  { label: "Certifications", href: "/certifications" },
  { label: "Technical resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
]

const services = [
  { label: "Soil resistivity testing", href: "/services#soil-testing" },
  { label: "Earthing system design", href: "/services#design" },
  { label: "Supply and installation", href: "/services#installation" },
  { label: "Lightning protection", href: "/services#lightning" },
  { label: "Testing and AMC", href: "/services#amc" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-night text-dim">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 items-center rounded-md bg-surface px-2.5">
              <Image src="/ash-logo.png" alt="Ash" width={1912} height={823} className="h-7 w-auto" />
            </span>
            <span className="text-base font-semibold">Structure India</span>
          </div>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-dim-2">
            Maintenance-free earthing and lightning protection, made in Ghaziabad and installed across India since{" "}
            {site.founded}.
          </p>
          <address className="mt-8 not-italic text-[15px] leading-relaxed text-dim-2">
            {site.address.lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <div className="mt-6 space-y-1.5 text-[15px]">
            {site.phones.map((p) => (
              <a key={p.href} href={p.href} className="flex gap-4 text-dim transition-colors hover:text-ash-orange">
                <span className="w-14 text-dim-3">{p.label}</span>
                <span className="tabular-nums">{p.display}</span>
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex gap-4 text-dim transition-colors hover:text-ash-orange">
              <span className="w-14 shrink-0 text-dim-3">Email</span>
              <span className="break-all">{site.email}</span>
            </a>
          </div>
        </div>

        <FooterCol title="Products" className="lg:col-span-3 lg:col-start-6">
          {productGroups.map((g) => (
            <FooterLink key={g.id} href={`/products#${g.id}`}>{g.label}</FooterLink>
          ))}
          <FooterLink href="/products">Full catalogue</FooterLink>
        </FooterCol>

        <FooterCol title="Services" className="lg:col-span-2">
          {services.map((s) => (
            <FooterLink key={s.href} href={s.href}>{s.label}</FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Company" className="lg:col-span-2">
          {company.map((s) => (
            <FooterLink key={s.href} href={s.href}>{s.label}</FooterLink>
          ))}
        </FooterCol>
      </div>

      <div className="soil-texture border-t border-[#8A847A]/30">
        <div className="container-site flex flex-col gap-3 py-6 text-[13px] text-dim-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <EarthMark className="h-3.5 w-3.5 text-dim-3" />
            © {year} Structure India. Ash® is a registered trademark of Structure India
          </p>
          <p>ISO 9001:2015 · MSME · NSIC registered</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-sm font-medium text-dim-3">{title}</h2>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-[15px] text-dim-2 transition-colors duration-150 hover:text-dim">
        {children}
      </Link>
    </li>
  )
}
