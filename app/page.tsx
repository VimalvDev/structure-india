import Hero from "@/components/home/hero"
import CredentialStrip from "@/components/home/credential-strip"
import ProductRange from "@/components/home/product-range"
import HowItWorks from "@/components/home/how-it-works"
import Comparison from "@/components/home/comparison"
import Stormflash from "@/components/home/stormflash"
import ServicesTimeline from "@/components/home/services-timeline"
import ClientsSection from "@/components/home/clients-section"
import Industries from "@/components/home/industries"
import FaqSection from "@/components/home/faq-section"
import CtaBand from "@/components/shared/cta-band"

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredentialStrip />
      <ProductRange />
      <HowItWorks />
      <Comparison />
      <Stormflash />
      <ServicesTimeline />
      <ClientsSection />
      <Industries />
      <FaqSection />
      <CtaBand />
    </>
  )
}
