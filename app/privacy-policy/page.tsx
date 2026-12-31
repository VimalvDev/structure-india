import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/privacy-policy" }, title: "Privacy policy", description: "What Structure India collects through this website, why, who handles it and how long it is kept." };

const c = legal.contact;
const mail = <a className="link" href={`mailto:${c.email}`}>{c.email}</a>;

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy policy" crumb="Privacy policy" text="What we collect through this website, why we collect it, who handles it and how long we keep it." sections={[
      ["Who we are", <>
        <p>{site.name} makes and installs Ash® earthing and lightning protection products. This policy covers the website {site.url.replace("https://", "")} and the enquiries sent through it.</p>
        <p>For any question about your data, contact {c.name} at {mail} or <a className="link whitespace-nowrap" href={c.phone.href}>{c.phone.label}</a>. Corporate office: {site.corporateOffice.join(", ")}.</p>
      </>],
      ["What we collect", <>
        <p>When you send the enquiry form, we receive:</p>
        <ul>
          <li>what the enquiry is about and the product or subject</li>
          <li>your name and email address</li>
          <li>your company and phone number, if you give them</li>
          <li>your message</li>
          <li>your IP address, which is passed to the security check described below</li>
        </ul>
        <p>Messages you type in the website chat stay in your browser until you press Send on the summary. We then receive the details shown there and use them to reply to you.</p>
        <p>If you call or email us directly, we receive what you tell us and your number or address. We do not ask for payment details, identity documents or sensitive personal data on this website.</p>
      </>],
      ["Why we use it", <>
        <p>We use these details only to reply to your enquiry: to send a price, a datasheet or certificate, to arrange a site visit, or to answer your question. If you later place an order, the same details go on the quotation, order and invoice.</p>
        <p>We do not use them for newsletters or marketing, and we do not sell or rent them.</p>
      </>],
      ["Who handles it", <>
        <p>We do not keep a database of form entries. Each enquiry is sent as an email, through these services:</p>
        <ul>
          <li><strong>Resend</strong> sends two emails: one to our enquiry inbox and a copy to you.</li>
          <li><strong>Rediffmail</strong> hosts the inbox where we receive and keep enquiries.</li>
          <li><strong>Cloudflare Turnstile</strong> checks that a form or chat request is sent by a person and not a bot. It loads with the contact and engineers forms and on the chat summary, and receives your IP address and technical details of your browser.</li>
          <li><strong>Vercel</strong> hosts the website. Like any web host, it handles your IP address and the pages you request, and keeps short-lived technical logs.</li>
        </ul>
        <p>Resend, Cloudflare and Vercel may process data on servers outside India. Each handles it under its own privacy terms.</p>
      </>],
      ["How long we keep it", <>
        <p>Enquiries are kept for {legal.keepEnquiries} from the date we receive them, then deleted. Records of orders and invoices are kept {legal.keepRecords}.</p>
      </>],
      ["Your choices", <>
        <p>You can ask to see the details we hold about you, correct them, delete them, or withdraw your consent to our using them. Email {mail} and we will reply within 30 days. We may need to keep order and invoice records that the law requires us to hold.</p>
      </>],
      ["Complaints", <>
        <p>If you are unhappy with how we handle your data, please contact {c.name} first, at {mail}. If we cannot resolve it, you can complain to the Data Protection Board of India.</p>
      </>],
      ["Cookies", <>
        <p>This website does not use analytics, advertising or tracking cookies. It stores one setting in your browser&apos;s session storage so that the opening animation plays only once per visit. It is cleared when you close the tab.</p>
        <p>The Cloudflare Turnstile check on the contact page may store technical data in your browser to tell people from bots.</p>
      </>],
      ["Changes to this policy", <>
        <p>If we change how we handle data, we will update this page and the date at the top. See also our <Link className="link" href="/terms">terms of use</Link>.</p>
      </>],
    ]} />
  );
}
