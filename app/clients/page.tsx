import type { Metadata } from "next"
import { clients } from "@/lib/site"
import { industries } from "@/lib/data/services"
import PageHeader from "@/components/shared/page-header"
import ClientWall from "@/components/shared/client-wall"
import CtaBand from "@/components/shared/cta-band"
import { Label } from "@/components/shared/earth-mark"
import CountUp from "@/components/motion/count-up"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Ash earthing and lightning protection has been supplied to NTPC, BHEL, GAIL, Indian Railways, the Indian Army and Air Force, SBI, BSNL and leading private companies.",
}

export default function ClientsPage() {
  const sectors = Array.from(new Set(clients.map((c) => c.sector)))
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Clients" }]}
        eyebrow="Clients"
        title="Organisations that have specified Ash"
        intro="Public sector utilities, the armed forces, railways, banks, telecom operators and private industry, on sites where a failed earth means downtime, damaged equipment or worse."
        aside={
          <dl className="grid grid-cols-2 gap-4">
            {(
              [
                [clients.length, "Named clients"],
                [sectors.length, "Sectors"],
              ] as const
            ).map(([k, v]) => (
              <div key={v} className="rounded-xl border border-line bg-surface p-5">
                <dt className="text-sm text-ink-muted">{v}</dt>
                <dd className="mt-2 font-mono text-[32px] font-medium tabular-nums text-ink">
                  <CountUp value={k} />
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="bg-night py-20 lg:py-28">
        <div className="container-site">
          <ClientWall showSector />
          <p className="mt-6 text-[13px] text-dim-3">
            Logos are trademarks of their owners and are shown to indicate supply history only
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <Label>By sector</Label>
            <h2 className="mt-4 text-[32px] leading-[1.1] text-ink sm:text-[40px]">What we do in each industry</h2>
          </Reveal>
          <Stagger as="ul" className="border-t border-line-strong lg:col-span-7 lg:col-start-6">
            {industries.map((ind) => (
              <StaggerItem
                as="li"
                key={ind.name}
                className="grid gap-1 border-b border-line py-5 sm:grid-cols-[220px_1fr] sm:gap-8"
              >
                <h3 className="text-[17px] text-ink">{ind.name}</h3>
                <p className="text-[15px] text-ink-muted">{ind.note}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Need references for a tender?"
        body="We can share supply records, test reports and contact references for comparable projects on request."
      />
    </>
  )
}
