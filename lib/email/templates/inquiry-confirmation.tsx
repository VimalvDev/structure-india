import * as React from "react";
import { Button, Heading, Hr, Link, Section, Text } from "@react-email/components";
import { site } from "@/lib/site";
import { DetailRow, EmailLayout, FooterText, MessageBlock, SITE_URL, button, color, heading, link, muted, text } from "./layout";

interface InquiryConfirmationProps {
  name: string;
  inquiryType: string;
  title: string;
  message: string;
}

const received = "We have received your enquiry. We usually reply within one business day.";
const phones = [
  { kind: "Mobile", ...site.mobile },
  { kind: "Mobile", ...site.mobile2 },
  { kind: "Office", ...site.office },
  { kind: "Landline", ...site.landline },
];

export default function InquiryConfirmation({ name, inquiryType, title, message }: InquiryConfirmationProps) {
  return (
    <EmailLayout
      preview={received}
      footer={
        <>
          <FooterText>Ash® earthing and LeeSas lightning protection, made in Ghaziabad since {site.since}</FooterText>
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
      </Section>
      <Text style={{ ...muted, margin: "0 0 8px" }}>Your message</Text>
      <MessageBlock message={message} />

      <Text style={{ ...muted, marginTop: "24px" }}>If it is urgent, call us.</Text>
      <Button href={site.mobile.href} className="btn" style={button}>Call {site.mobile.label}</Button>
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
