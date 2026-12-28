import * as React from "react";
import { Button, Column, Heading, Link, Row, Section, Text } from "@react-email/components";
import type { ContactPayload } from "@/lib/validations/contact";
import { DetailRow, EmailLayout, FooterText, button, color, heading, link, muted, text } from "./layout";

interface InquiryNotificationProps extends Omit<ContactPayload, "turnstileToken" | "website"> {
  submittedAt: string;
}

export default function InquiryNotification({ inquiryType, title, name, email, phone, message, submittedAt }: InquiryNotificationProps) {
  const tel = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
  const reply = `mailto:${email}?subject=${encodeURIComponent(`Re: ${title}`)}`;
  const outline: React.CSSProperties = { ...button, backgroundColor: color.white, color: color.red, border: `1px solid ${color.red}`, padding: "13px 23px" };

  return (
    <EmailLayout
      preview={`${inquiryType}: ${message.slice(0, 90)}`}
      footer={<FooterText>Sent from the enquiry form on the Structure India website. Reply to this email to answer {name} directly.</FooterText>}
    >
      <Heading as="h1" style={heading}>{title}</Heading>
      <Text style={{ ...muted, margin: "0 0 24px" }}>{inquiryType}</Text>

      <Section style={{ backgroundColor: color.mist, borderLeft: `4px solid ${color.red}`, padding: "16px 20px" }}>
        <Text style={{ ...text, margin: 0, wordBreak: "break-word" }}>
          {message.split(/\r?\n/).map((line, i) => <React.Fragment key={i}>{i > 0 && <br />}{line}</React.Fragment>)}
        </Text>
      </Section>

      <Section style={{ padding: "16px 0 24px" }}>
        <DetailRow label="Name">{name}</DetailRow>
        <DetailRow label="Phone">{phone ? <Link href={tel} style={link}>{phone}</Link> : <span style={{ color: color.muted }}>Not given</span>}</DetailRow>
        <DetailRow label="Email"><Link href={`mailto:${email}`} style={{ ...link, wordBreak: "break-all" }}>{email}</Link></DetailRow>
        <DetailRow label="Submitted">{submittedAt}</DetailRow>
      </Section>

      <Row>
        <Column className="btn-cell" style={{ width: "1%", paddingRight: "12px", whiteSpace: "nowrap" }}>
          <Button href={reply} className="btn" style={button}>Reply by email</Button>
        </Column>
        <Column className="btn-cell">
          {phone && <Button href={tel} className="btn" style={outline}>Call {phone}</Button>}
        </Column>
      </Row>
    </EmailLayout>
  );
}
