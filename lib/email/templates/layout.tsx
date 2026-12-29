import * as React from "react";
import { Body, Column, Container, Head, Html, Img, Link, Preview, Row, Section, Text, render } from "@react-email/components";
import { site } from "@/lib/site";

/** Absolute https origin for links and the logo. Mail apps cannot load relative, localhost or private URLs. */
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
export const SITE_URL = envUrl?.startsWith("https://") && !envUrl.includes("localhost") ? envUrl : site.url;
export const LOGO_URL = `${SITE_URL}/brand/si-logo-email.png`;

/** The website's palette (app/globals.css). */
export const color = { red: "#d62026", ink: "#20232c", muted: "#59606d", line: "#d8dbe0", mist: "#eef0f2", storm: "#262a38", white: "#ffffff", onStorm: "#c9cdd4" };
export const font = '"Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const heading: React.CSSProperties = { color: color.ink, fontSize: "26px", lineHeight: "32px", fontWeight: 700, margin: "0 0 8px", wordBreak: "break-word" };
export const text: React.CSSProperties = { color: color.ink, fontSize: "16px", lineHeight: "24px", margin: "0 0 16px" };
export const muted: React.CSSProperties = { ...text, color: color.muted };
export const link: React.CSSProperties = { color: color.red, fontWeight: 600, textDecoration: "underline" };
export const button: React.CSSProperties = { backgroundColor: color.red, color: color.white, fontSize: "16px", fontWeight: 600, lineHeight: "20px", padding: "14px 24px", borderRadius: "2px", textDecoration: "none", display: "inline-block" };
export const pad: React.CSSProperties = { padding: "0 40px" };

const responsive = `
  @media only screen and (max-width: 600px) {
    .px { padding-left: 20px !important; padding-right: 20px !important; }
    .btn { display: block !important; width: 100% !important; box-sizing: border-box; text-align: center !important; }
    .btn-cell { display: block !important; width: 100% !important; padding: 0 0 12px !important; }
  }
`;

export function EmailLayout({ preview, footer, children }: { preview: string; footer: React.ReactNode; children: React.ReactNode }) {
  return (
    <Html lang="en-IN">
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <style>{responsive}</style>
      </Head>
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: color.mist, fontFamily: font, margin: 0, padding: "24px 0" }}>
        <Container style={{ backgroundColor: color.white, width: "100%", maxWidth: "600px", margin: "0 auto" }}>
          <Section className="px" style={{ ...pad, borderTop: `4px solid ${color.red}`, paddingTop: "24px", paddingBottom: "24px" }}>
            <Row>
              <Column style={{ width: "44px", verticalAlign: "middle" }}>
                <Img src={LOGO_URL} width={44} height={44} alt="Structure India" style={{ display: "block", width: "44px", height: "44px", color: color.ink, fontWeight: 700, fontSize: "16px", fontFamily: font }} />
              </Column>
              <Column style={{ verticalAlign: "middle", paddingLeft: "16px" }}>
                <Text style={{ color: color.ink, fontSize: "18px", lineHeight: "24px", fontWeight: 700, margin: 0 }}>Structure India</Text>
              </Column>
            </Row>
          </Section>
          <Section className="px" style={{ ...pad, paddingTop: "8px", paddingBottom: "24px" }}>{children}</Section>
          <Section className="px" style={{ ...pad, backgroundColor: color.storm, paddingTop: "24px", paddingBottom: "24px" }}>{footer}</Section>
        </Container>
      </Body>
    </Html>
  );
}

/** The plain-text part of an email: detail rows as "Label: value", and the visitor's line breaks kept. */
export const asText = (email: React.ReactElement) => render(email, {
  plainText: true,
  htmlToTextOptions: {
    preserveNewlines: true,
    selectors: [{ selector: "td.label", format: "label" }],
    formatters: { label: (elem: { children: unknown[] }, walk: (nodes: unknown[], b: unknown) => void, builder: { addInline: (s: string) => void }) => { walk(elem.children, builder); builder.addInline(": "); } },
  },
});

/** Label and value on one line with a thin rule under it. Padding sits on the cells: table rows ignore margin. */
export function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  const cell: React.CSSProperties = { borderBottom: `1px solid ${color.line}`, padding: "12px 0", fontSize: "16px", lineHeight: "24px", verticalAlign: "top" };
  return (
    <Row>
      <Column className="label" style={{ ...cell, width: "38%", color: color.muted, paddingRight: "16px" }}>{label}</Column>
      <Column style={{ ...cell, color: color.ink, wordBreak: "break-word" }}>{children}</Column>
    </Row>
  );
}

export function FooterText({ children, dim }: { children: React.ReactNode; dim?: boolean }) {
  return <Text style={{ color: dim ? color.onStorm : color.white, fontSize: dim ? "14px" : "16px", lineHeight: "22px", margin: dim ? "8px 0 0" : 0 }}>{children}</Text>;
}

export const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} style={{ color: color.white, textDecoration: "underline" }}>{children}</Link>
);

/** What the visitor typed. Plain text, line breaks kept by pre-wrap. */
export function MessageBlock({ message }: { message: string }) {
  return (
    <Section style={{ backgroundColor: color.mist, borderLeft: `4px solid ${color.red}`, padding: "16px 20px" }}>
      <Text style={{ ...text, margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{message}</Text>
    </Section>
  );
}
