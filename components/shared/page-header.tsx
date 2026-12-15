import Link from "next/link"
import { Label } from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

type Crumb = { label: string; href?: string }

export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs = [],
  children,
  aside,
}: {
  eyebrow?: string
  title: string
  intro?: string
  crumbs?: Crumb[]
  children?: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section className="border-b border-line">
      <div className="container-site pb-14 pt-10 sm:pb-16 lg:pb-20">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-12 sm:mb-16">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-faint">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-ink">{c.label}</Link>
                  ) : (
                    <span className="text-ink-muted" aria-current="page">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={aside ? "grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8" : ""}>
          <Reveal className={aside ? "lg:col-span-7" : ""}>
            {eyebrow && <Label>{eyebrow}</Label>}
            <h1 className="mt-5 max-w-4xl text-[40px] leading-[1.03] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[64px]">
              {title}
            </h1>
            {intro && <p className="mt-6 max-w-[38rem] text-lg leading-[1.6] text-ink-muted">{intro}</p>}
            {children}
          </Reveal>
          {aside && (
            <Reveal delay={0.08} className="lg:col-span-5">
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
