import { NextRequest, NextResponse } from "next/server";
import { render } from "@react-email/components";
import { resend } from "@/lib/server/resend";
import { contactSchema } from "@/lib/validations/contact";
import InquiryNotification from "@/lib/email/templates/inquiry-notification";
import InquiryConfirmation from "@/lib/email/templates/inquiry-confirmation";

import { formatTimestampIST, maskEmail } from "@/lib/format";
import { verifyTurnstileToken } from "@/lib/server/turnstile";
import { site } from "@/lib/site";

/** Subject lines are one line: drop the line breaks a visitor can type or paste. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

// ─── Route Handler ───────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  // Rate limiting is done at the Cloudflare edge; the IP is only passed to Turnstile.
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";

  // Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  // Validate
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      {
        success: false,
        message: "Please fix the errors below.",
        errors: fieldErrors,
      },
      { status: 400 }
    );
  }

  const { inquiryType, title, name, email, phone, message, website, turnstileToken } = result.data;
  const company = result.data.company?.trim() ?? "";
  const submittedAt = formatTimestampIST();

  // ── 0. Anti-Spam Checks ───────────────────────────────────────────────────

  // Honeypot check
  if (website) {
    // A bot filled in the hidden field. Silently return success to avoid signaling the bot.
    console.debug(`[contact/route] Honeypot triggered by IP: ${ip} | Submitter: ${maskEmail(email)}`);
    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  }

  // Turnstile verification
  const isTurnstileValid = await verifyTurnstileToken(turnstileToken, ip, "contact");
  if (!isTurnstileValid) {
    return NextResponse.json(
      {
        success: false,
        message: "Verification failed. Please try again.",
      },
      { status: 400 }
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL ?? "noreply@structure-india.com";
  const notificationEmail =
    process.env.NOTIFICATION_EMAIL ?? "structureindia_delhi@rediffmail.com";

  // React escapes every value in the HTML; the plain-text part is rendered from the same tree.
  const notification = InquiryNotification({ inquiryType, title, name, company, email, phone: phone ?? "", message, submittedAt });
  const confirmation = InquiryConfirmation({ name, company, inquiryType, title, message });

  // ── 1. Send notification to team ──────────────────────────────────────────
  try {
    const { error } = await resend.emails.send({
      from: `Structure India <${fromEmail}>`,
      to: [notificationEmail],
      replyTo: email,
      subject: `New enquiry: ${[title, name, company].filter(Boolean).map(oneLine).join(", ")}`,
      react: notification,
      text: await render(notification, { plainText: true }),
    });

    if (error) {
      console.error(
        "[contact/route] Notification email failed:",
        error.message,
        "| Submitter:",
        maskEmail(email)
      );
      return NextResponse.json(
        {
          success: false,
          message:
            "Something went wrong sending your enquiry. Please try again or contact us directly.",
        },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error(
      "[contact/route] Notification email exception:",
      err instanceof Error ? err.message : err,
      "| Submitter:",
      maskEmail(email)
    );
    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong sending your enquiry. Please try again or contact us directly.",
      },
      { status: 500 }
    );
  }

  // ── 2. Send confirmation to submitter ─────────────────────────────────────
  try {
    const { error } = await resend.emails.send({
      from: `Structure India <${fromEmail}>`,
      to: [email],
      replyTo: site.email,
      subject: `We've received your enquiry — ${oneLine(title)}`,
      react: confirmation,
      text: await render(confirmation, { plainText: true }),
    });

    if (error) {
      // Notification succeeded, so we still return 200 but log the failure
      console.warn(
        "[contact/route] Confirmation email failed:",
        error.message,
        "| Submitter:",
        maskEmail(email),
        "— manual follow-up needed"
      );
    }
  } catch (err) {
    console.warn(
      "[contact/route] Confirmation email exception:",
      err instanceof Error ? err.message : err,
      "| Submitter:",
      maskEmail(email),
      "— manual follow-up needed"
    );
  }

  return NextResponse.json({
    success: true,
    message: "Your enquiry has been submitted successfully.",
  });
}
