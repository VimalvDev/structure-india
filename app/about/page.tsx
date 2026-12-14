import Link from "next/link"
import type { Metadata } from "next"
import { site, yearsInBusiness } from "@/lib/site"
import PageHeader from "@/components/shared/page-header"
import CtaBand from "@/components/shared/cta-band"
import { Label } from "@/components/shared/earth-mark"
import RevealImage from "@/components/motion/reveal-image"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Structure India manufactures Ash maintenance-free earthing and lightning protection systems in Ghaziabad. ISO 9001:2015 certified, MSME and NSIC registered, supplying across India since 2005.",
}

const principles = [
  {
    t: "Measure first",
    d: "Every installation we design starts with a soil resistivity reading. Electrode type and pit count follow from the number, not from a standard drawing.",
  },
  {
    t: "Test what we make",
    d: "Electrodes are made to IS 3043 and tested at CPRI and RDSO. Stormflash terminals carry NF C 17-102 certification.",
  },
  {
    t: "Install with our own people",
    d: "Supply-and-install jobs are done by our own crews, so the person who bores the pit answers to the engineer who designed it.",
  },
  {
    t: "Stay after handover",
    d: "Readings are recorded at commissioning, and AMC customers get scheduled re-tests before and after the monsoon.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "About" }]}
        eyebrow="About Structure India"
        title={`${yearsInBusiness} years of giving fault current somewhere safe to go`}
      />

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-night lg:col-span-5">
            <RevealImage
              src="/img/hero-image.png"
              alt="Ash gel earthing electrodes"
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.08} className="prose-site lg:col-span-6 lg:col-start-7">
            <p className="!text-[22px] !leading-[1.5] !text-ink">
              Structure India was founded in {site.founded} in Ghaziabad, on the edge of Delhi, to fix a problem every
              electrical contractor knew: earth pits that tested fine at handover and failed a few monsoons later.
            </p>
            <p>
              The answer was <span className="font-medium text-ink">Ash</span>, our registered brand of
              maintenance-free gel earthing electrodes and backfill compound. Instead of relying on salt and charcoal
              staying wet, the Ash electrode sits in a conductive, non-corrosive compound that holds its own moisture
              and never lets the soil touch the pipe.
            </p>
            <p>
              From that first product the range has grown to cover the whole system: copper bonded rods and plates,
              chamber covers and test links, busbars and conductors, exothermic welding, and Stormflash ESE lightning
              arresters for the roof.
            </p>
            <p>
              Ash products are specified by power utilities, PSUs, the armed forces, railways, banks, telecom
              operators and private industry across India, either supplied to contractors or designed and installed
              end to end by our own teams.
            </p>

            <Stagger as="dl" className="mt-12 grid grid-cols-2 gap-4">
              {[
                ["Founded", String(site.founded)],
                ["Head office", "Ghaziabad, UP"],
                ["Brand", "Ash®"],
                ["Quality system", "ISO 9001:2015"],
              ].map(([k, v]) => (
                <StaggerItem key={k} className="rounded-xl border border-line bg-surface p-5">
                  <dt className="text-sm text-ink-muted">{k}</dt>
                  <dd className="mt-1 text-xl font-medium text-ink">{v}</dd>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 lg:py-28">
        <div className="container-site">
          <Reveal>
            <Label>How we work</Label>
            <h2 className="mt-4 max-w-2xl text-[32px] leading-[1.1] text-ink sm:text-[40px]">Four rules we do not bend</h2>
          </Reveal>
          <Stagger as="ol" className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <StaggerItem as="li" key={p.t} className="border-t border-line-strong pt-6">
                <span className="font-mono text-[13px] tabular-nums text-ink-faint">{i + 1}</span>
                <h3 className="mt-4 text-xl text-ink">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <Label>Ash and Structure India</Label>
            <h2 className="mt-4 text-[32px] leading-[1.1] text-ink sm:text-[40px]">One company, one brand</h2>
          </Reveal>
          <Reveal delay={0.08} className="prose-site lg:col-span-6 lg:col-start-7">
            <p>
              <span className="font-medium text-ink">Structure India</span> is the registered company, the name on
              our ISO certificate, MSME and NSIC registrations, GST invoices and tender documents.
            </p>
            <p>
              <span className="font-medium text-ink">Ash®</span> is the trademark under which we make and sell our
              earthing and lightning protection products. If you see Ash on an electrode, a compound bag or an air
              terminal, Structure India made it and stands behind it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/certifications" className="btn btn-dark">Certifications</Link>
              <Link href="/clients" className="btn btn-outline">Our clients</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
