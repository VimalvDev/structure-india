import Link from "next/link"
import Image from "next/image"
import { productGroups } from "@/lib/data/product-groups"
import { site } from "@/lib/site"
import MobilePair from "@/components/shared/mobile-pair"

const services = [
  { label: "Soil resistivity testing", href: "/services#soil-testing" },
  { label: "Earthing system design", href: "/services#design" },
  { label: "Supply & installation", href: "/services#installation" },
  { label: "Lightning protection", href: "/services#lightning" },
  { label: "Testing & AMC", href: "/services#amc" },
]

const company = [
  { label: "About", href: "/about" },
  { label: "Clients", href: "/clients" },
  { label: "Certifications", href: "/certifications" },
  { label: "Technical Guide", href: "/resources" },
  { label: "Contact", href: "/contact" },
]

const link = "text-white/75 transition-colors hover:text-white"

/**
 * Bottom of the dark page-end canvas. After a <CtaBand> it continues that section seamlessly;
 * on pages without one it gets the curved top itself (see `.site-footer` in app/globals.css).
 */
export default function Footer() {
  const office = site.phones[0]

  return (
    <footer className="site-footer overflow-hidden bg-night text-white">
      <div className="container-hero">
        <div className="footer-divider grid grid-cols-2 gap-x-6 gap-y-10 border-t py-14 md:grid-cols-12 md:py-16 lg:gap-8">
          <div className="col-span-2 md:col-span-12 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Ash by Structure India, home">
              <Image src="/ash-logo.png" alt="" width={1912} height={823} className="h-8 w-auto brightness-0 invert" />
              <span className="h-7 w-px bg-white/25" aria-hidden="true" />
              <span className="text-[15px] font-semibold tracking-[-0.01em]">Structure India</span>
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              Maintenance-free earthing and lightning protection for critical infrastructure. Manufactured in Ghaziabad, executed nationwide since{" "}
              {site.founded}.
            </p>

            <dl className="mt-8 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-3 text-[15px]">
              <dt className="text-white/45">Office</dt>
              <dd>
                <a href={office.href} className={`tabular-nums ${link}`}>{office.display}</a>
              </dd>
              <dt className="text-white/45">Mobile</dt>
              <dd className="text-white/75">
                <MobilePair linkClassName={link} />
              </dd>
              <dt className="text-white/45">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className={`break-all ${link}`}>{site.email}</a>
              </dd>
              <dt className="text-white/45">Address</dt>
              <dd className="leading-relaxed text-white/75">
                <address className="not-italic">
                  {site.address.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
              </dd>
            </dl>
          </div>

          <FooterCol title="Products" className="md:col-span-4 lg:col-span-3">
            {productGroups.map((g) => (
              <FooterLink key={g.id} href={`/products#${g.id}`}>{g.label}</FooterLink>
            ))}
            <FooterLink href="/products">Full catalogue</FooterLink>
          </FooterCol>
          <FooterCol title="Services" className="md:col-span-4 lg:col-span-2">
            {services.map((s) => (
              <FooterLink key={s.href} href={s.href}>{s.label}</FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="Company" className="md:col-span-4 lg:col-span-2">
            {company.map((s) => (
              <FooterLink key={s.href} href={s.href}>{s.label}</FooterLink>
            ))}
          </FooterCol>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pb-4 pt-6 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Structure India · Ash® is a registered trademark of Structure India</p>
          <p>ISO 9001 · 14001 · 45001 · CE · RoHS · NSIC · MSME · IEC</p>
        </div>
      </div>

      {/* Monumental wordmark, cropped by the bottom edge */}
      <p
        aria-hidden="true"
        className="-mb-2 mt-4 select-none whitespace-nowrap bg-gradient-to-b from-white/[0.28] via-white/[0.13] to-white/[0.03] bg-clip-text text-center text-[clamp(2rem,11.8vw,12rem)] font-semibold leading-[0.82] tracking-[-0.04em] text-transparent md:-mb-3 md:mt-6"
      >
        STRUCTURE INDIA
      </p>
    </footer>
  )
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.12em] text-white/45">{title}</h2>
      <ul className="space-y-3">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className={`text-[15px] ${link}`}>
        {children}
      </Link>
    </li>
  )
}
