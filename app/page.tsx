import Hero from "@/components/home/hero"
import CredentialStrip from "@/components/home/credential-strip"
import ProductRange from "@/components/home/product-range"
import ByTheNumbers from "@/components/home/by-the-numbers"
import ServicesShowcase from "@/components/home/services-showcase"
import EngineeringSpotlight from "@/components/home/engineering-spotlight"
import Stormflash from "@/components/home/stormflash"
import Industries from "@/components/home/industries"
import FaqSection from "@/components/home/faq-section"
import CtaBand from "@/components/shared/cta-band"

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredentialStrip />
      <ProductRange />
      <ByTheNumbers />
      <ServicesShowcase />
      <EngineeringSpotlight />
      <Stormflash />
      <Industries />
      <FaqSection />
      <CtaBand />
    </>
  )
}
