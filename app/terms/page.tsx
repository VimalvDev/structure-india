import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/terms" }, title: "Terms of use", description: "Terms for using the Structure India website: technical information, prices, pictures, trademarks and links." };

export default function Terms() {
  return (
    <LegalPage title="Terms of use" crumb="Terms of use" text={`The terms for using this website, run by ${site.name}.`} sections={[
      ["Technical information", <>
        <p>Specifications, tables, protection radii and resistance values on this website are for general reference. The final design of any earthing or lightning protection system follows a site survey and the project specification, and the consultant&apos;s or utility&apos;s requirements take precedence.</p>
        <p>We may change product details without notice as the products develop.</p>
      </>],
      ["Prices and supply", <>
        <p>Nothing on this website is an offer to sell. Prices, quantities, delivery and other supply terms are only those in our written quotation or in an order we have accepted.</p>
      </>],
      ["Pictures", <>
        <p>Product pictures show the typical product. The supplied product may differ slightly in colour, finish or detail.</p>
      </>],
      ["Trademarks and content", <>
        <p>Ash® is a registered trademark of {site.name}. The text, drawings and pictures on this website belong to {site.name} and may not be copied for commercial use without our written permission.</p>
        <p>Client logos belong to their owners. They are shown only to indicate past supply and installation.</p>
      </>],
      ["Links to other websites", <>
        <p>Links to other websites, such as maps, are given for convenience. We are not responsible for their content or their privacy practices.</p>
      </>],
      ["Law and courts", <>
        <p>These terms are governed by {legal.law}. The courts at {legal.courts} have jurisdiction over any dispute.</p>
        <p>How we handle personal data is set out in our <Link className="link" href="/privacy-policy">privacy policy</Link>.</p>
      </>],
    ]} />
  );
}
