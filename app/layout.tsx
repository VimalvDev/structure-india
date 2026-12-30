import type { Metadata, Viewport } from "next";
import { Anek_Latin, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HelpBox } from "@/components/HelpBox";
import { Loader } from "@/components/Loader";
import { Motion } from "@/components/Motion";
import { phones, site } from "@/lib/site";
import "./globals.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ash earthing and lightning protection | Structure India", template: "%s | Structure India" },
  description: "Ash gel earthing electrodes, Stormflash lightning arresters up to 107 m radius, backfill compound and accessories, made in Ghaziabad. Supplied to BHEL, SAIL, BEL and BARC.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Structure India", images: ["/img/og-v3.jpg"] },
};
export const viewport: Viewport = { themeColor: "#262a38" };

const org = {
  "@context": "https://schema.org", "@type": "Organization", name: "Structure India", url: site.url, logo: `${site.url}/brand/si-logo.png`, foundingDate: site.since, email: site.email, telephone: site.mobile.label,
  contactPoint: phones.map((p) => ({ "@type": "ContactPoint", telephone: p.label, contactType: "sales", areaServed: "IN" })),
  address: { "@type": "PostalAddress", streetAddress: "547-548, 5th Floor, Cloud 9 Corporate Tower, Sector-1, Vaishali", addressLocality: "Ghaziabad", addressRegion: "Uttar Pradesh", postalCode: "201010", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body>
        <Motion>
          <Loader />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <HelpBox />
        </Motion>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
