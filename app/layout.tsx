import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/motion/motion-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin", "greek"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin", "greek"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Ash by Structure India — Maintenance-Free Earthing & Lightning Protection",
    template: "%s | Ash — Structure India",
  },
  description:
    "Manufacturer of maintenance-free chemical earthing electrodes, backfill compound, copper bonded rods and ESE lightning arresters. ISO 9001, 14001 & 45001 certified, CE and RoHS compliant, independently lab-tested. Supply and installation across India since 2005.",
  openGraph: {
    type: "website",
    siteName: "Ash — Structure India",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
