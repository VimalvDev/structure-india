import Link from "next/link"
import SectionHeading from "@/components/shared/section-heading"
import ClientWall from "@/components/shared/client-wall"

export default function ClientsSection() {
  return (
    <section className="bg-night py-24 text-dim lg:py-32">
      <div className="container-site">
        <SectionHeading
          dark
          align="split"
          eyebrow="Clients"
          title="Specified on sites where an earth cannot fail"
          intro="Power utilities, PSUs, the armed forces, railways, banks and telecom operators have used Ash earthing and lightning protection."
          action={
            <Link
              href="/clients"
              className="inline-flex text-[15px] font-medium text-dim underline decoration-white/25 underline-offset-[6px] transition-colors hover:decoration-ash-orange"
            >
              All clients by sector
            </Link>
          }
        />
        <div className="mt-16">
          <ClientWall />
        </div>
      </div>
    </section>
  )
}
