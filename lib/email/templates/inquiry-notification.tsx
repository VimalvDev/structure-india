import * as React from "react";
import { Button, Column, Heading, Link, Row, Section, Text } from "@react-email/components";
import type { ContactPayload } from "@/lib/validations/contact";
import { phones } from "@/lib/site";
import { DetailRow, EmailLayout, FooterLink, FooterText, MessageBlock, button, color, heading, link, muted, text } from "./layout";

interface InquiryNotificationProps extends Omit<ContactPayload, "turnstileToken" | "website"> {
  submittedAt: string;
  /** Extra rows from the engineer form. */
  details?: [string, string][];
  /** The chat: the phone number first, as a tap-to-call link. */
  callFirst?: boolean;
}

export default function InquiryNotification({ inquiryType, title, name, company, email, phone, message, submittedAt, details = [], callFirst = false }: InquiryNotificationProps) {
  const tel = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
  const reply = `mailto:${email}?subject=${encodeURIComponent(`Re: ${title}`)}`;
  const outline: React.CSSProperties = { ...button, backgroundColor: color.white, color: color.red, border: `1px solid ${color.red}`, padding: "13px 23px" };

  return (
    <EmailLayout
      preview={`${inquiryType}: ${message.slice(0, 90)}`}
      footer={
        <>
          <FooterText>Sent from the {callFirst ? "chat" : "enquiry form"} on the Structure India website. {email ? `Reply to this email to answer ${name} directly.` : `No email given: call ${name} on ${phone}.`}</FooterText>
          <FooterText dim>Structure India: {phones.map((p, i) => <React.Fragment key={p.href}>{i > 0 && " · "}<FooterLink href={p.href}>{p.label}</FooterLink></React.Fragment>)}</FooterText>
        </>
      }
    >
      <Heading as="h1" style={heading}>{title}</Heading>
      <Text style={{ ...muted, margin: callFirst && phone ? "0 0 8px" : "0 0 24px" }}>{inquiryType}</Text>
      {callFirst && phone && <Text style={{ ...text, fontSize: "20px", lineHeight: "28px", fontWeight: 700, margin: "0 0 24px" }}><Link href={tel} style={link}>Call {phone}</Link></Text>}

      <MessageBlock message={message} />

      <Section style={{ padding: "16px 0 24px" }}>
        <DetailRow label="Product or subject">{title}</DetailRow>
        <DetailRow label="Name">{name}</DetailRow>
        {company && <DetailRow label="Company">{company}</DetailRow>}
        <DetailRow label="Phone">{phone ? <Link href={tel} style={link}>{phone}</Link> : <span style={{ color: color.muted }}>Not given</span>}</DetailRow>
        <DetailRow label="Email">{email ? <Link href={`mailto:${email}`} style={{ ...link, wordBreak: "break-all" }}>{email}</Link> : <span style={{ color: color.muted }}>Not given</span>}</DetailRow>
        {details.map(([k, v]) => <DetailRow key={k} label={k}>{v}</DetailRow>)}
        <DetailRow label="Submitted">{submittedAt}</DetailRow>
      </Section>

      <Row>
        <Column className="btn-cell" style={{ width: "1%", paddingRight: "12px", whiteSpace: "nowrap" }}>
          {email ? <Button href={reply} className="btn" style={button}>Reply by email</Button> : phone && <Button href={tel} className="btn" style={button}>Call {phone}</Button>}
        </Column>
        <Column className="btn-cell">
          {email && phone && <Button href={tel} className="btn" style={outline}>Call {phone}</Button>}
        </Column>
      </Row>
    </EmailLayout>
  );
}
