import * as React from "react";
import { Button, Heading, Hr, Link, Section, Text } from "@react-email/components";
import { phones, site } from "@/lib/site";
import { DetailRow, EmailLayout, FooterText, MessageBlock, SITE_URL, button, color, heading, link, muted, text } from "./layout";

interface InquiryConfirmationProps {
  name: string;
  company?: string;
  inquiryType: string;
  title: string;
  message: string;
  /** Extra rows from the engineer form, and the line that replaces the usual first paragraph. */
  details?: [string, string][];
  intro?: string;
}


export default function InquiryConfirmation({ name, company, inquiryType, title, message, details = [], intro }: InquiryConfirmationProps) {
  const received = intro ?? `We have received your enquiry about ${title}. We usually reply within one business day, Monday to Saturday. If it is urgent, call ${site.mobile.label}.`;
  return (
    <EmailLayout
      preview={received}
      footer={
        <>
          <FooterText>Ash® earthing and lightning protection, made in Ghaziabad since {site.since}</FooterText>
          <FooterText dim>© {new Date().getFullYear()} {site.name}. Reply to this email to reach our team.</FooterText>
        </>
      }
    >
      <Heading as="h1" style={heading}>Thank you, {name}</Heading>
      <Text style={text}>{received}</Text>

      <Text style={{ ...text, fontWeight: 700, margin: "16px 0 0" }}>Your enquiry details</Text>
      <Section style={{ padding: "0 0 16px" }}>
        <DetailRow label="About">{inquiryType}</DetailRow>
        <DetailRow label="Product or subject">{title}</DetailRow>
        <DetailRow label="Name">{name}</DetailRow>
        {company && <DetailRow label="Company">{company}</DetailRow>}
        {details.map(([k, v]) => <DetailRow key={k} label={k}>{v}</DetailRow>)}
      </Section>
      <Text style={{ ...muted, margin: "0 0 8px" }}>Your message</Text>
      <MessageBlock message={message} />

      <Button href={site.mobile.href} className="btn" style={{ ...button, marginTop: "24px" }}>Call {site.mobile.label}</Button>
      <Text style={{ ...text, margin: "16px 0 0" }}>
        <Link href={`${SITE_URL}/products`} style={link}>See our products</Link>
      </Text>

      <Hr style={{ borderColor: color.line, margin: "32px 0 24px" }} />

      <Text style={{ ...text, fontWeight: 700, margin: "0 0 4px" }}>Corporate office</Text>
      <Text style={muted}>
        {site.corporateOffice.map((line, i) => <React.Fragment key={line}>{i > 0 && <br />}{line}</React.Fragment>)}
      </Text>

      <Text style={{ ...text, fontWeight: 700, margin: "0 0 4px" }}>Phone</Text>
      <Text style={muted}>
        {phones.map((p, i) => (
          <React.Fragment key={p.href}>{i > 0 && <br />}{p.kind}: <Link href={p.href} style={{ ...link, whiteSpace: "nowrap" }}>{p.label}</Link></React.Fragment>
        ))}
      </Text>

      <Text style={{ ...text, fontWeight: 700, margin: "0 0 4px" }}>Email</Text>
      <Text style={{ ...muted, margin: 0, wordBreak: "break-all" }}>
        <Link href={`mailto:${site.email}`} style={link}>{site.email}</Link>
      </Text>
    </EmailLayout>
  );
}
