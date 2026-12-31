import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/server/resend";
import { chatSchema, checkFiles, contactSchema, engineerSchema } from "@/lib/validations/contact";
import InquiryNotification from "@/lib/email/templates/inquiry-notification";
import InquiryConfirmation from "@/lib/email/templates/inquiry-confirmation";
import { asText } from "@/lib/email/templates/layout";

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

  // Parse body: JSON from the contact form, multipart (with optional drawings) from /talk-to-our-engineers.
  const engineers = request.headers.get("content-type")?.startsWith("multipart/form-data") ?? false;
  let body: unknown;
  let files: File[] = [];
  try {
    if (engineers) {
      const form = await request.formData();
      files = form.getAll("files").filter((f): f is File => f instanceof File);
      body = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string"));
    } else {
      body = await request.json();
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  // Validate. The chat posts JSON like the contact form, marked with source "chat".
  const chat = !engineers && (body as { source?: unknown } | null)?.source === "chat";
  const result = engineers ? engineerSchema.safeParse(body) : chat ? chatSchema.safeParse(body) : contactSchema.safeParse(body);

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

  // Attached only to the team email, held in memory for this request and never stored.
  const checked = await checkFiles(files);
  if ("error" in checked) {
    return NextResponse.json({ success: false, message: checked.error, errors: { files: checked.error } }, { status: 400 });
  }
  const attachments = checked.files;

  // Both forms go out in the same two emails; the engineer form's own fields are extra detail rows.
  const d = result.data;
  const { name, message, website, turnstileToken } = d;
  const email = d.email ?? "";
  const phone = d.phone ?? "";
  const company = d.company?.trim() ?? "";
  const inquiryType = "help" in d ? "Talk to our engineers" : d.inquiryType;
  const title = "help" in d ? d.help : d.title;
  const details: [string, string][] = "help" in d ? [
    ["Site", d.city], ["Soil", d.soil], ["Connected load, transformer or DG size", d.load || "Not given"],
    ["Resistance to be reached", d.resistance ? `${d.resistance} Ω` : "Not given"], ["Best time to call", d.time],
    ["Drawing or BOQ", attachments.map((a) => a.filename).join(", ") || "None"],
  ] : [];
  const intro = "help" in d ? "Thank you. An engineer will call you, usually within one business day." : undefined;
  const action = engineers ? "engineers" : chat ? "chat" : "contact";
  const submittedAt = formatTimestampIST();

  // ── 0. Anti-Spam Checks ───────────────────────────────────────────────────

  // Honeypot check
  if (website) {
    // A bot filled in the hidden field. Silently return success to avoid signaling the bot.
    console.debug(`[contact/route] Honeypot triggered by IP: ${ip} | Submitter: ${email ? maskEmail(email) : "no email"}`);
    return NextResponse.json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
    });
  }

  // Turnstile verification
  const isTurnstileValid = await verifyTurnstileToken(turnstileToken, ip, action);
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
    process.env.RESEND_FROM_EMAIL ?? "noreply@ashelectrode.com";
  const notificationEmail =
    process.env.NOTIFICATION_EMAIL ?? "structureindia_delhi@rediffmail.com";

  // React escapes every value in the HTML; the plain-text part is rendered from the same tree.
  const notification = InquiryNotification({ inquiryType, title, name, company, email, phone, message, submittedAt, details, callFirst: chat });
  const confirmation = InquiryConfirmation({ name, company, inquiryType, title, message, details, intro });

  // ── 1. Send notification to team ──────────────────────────────────────────
  try {
    const { error } = await resend.emails.send({
      from: `Structure India <${fromEmail}>`,
      to: [notificationEmail],
      // No email from the chat: no reply-to, and no copy to the sender below.
      replyTo: email || undefined,
      subject: chat ? [title, name].map(oneLine).join(", ") : `New enquiry: ${[title, name, company].filter(Boolean).map(oneLine).join(", ")}`,
      react: notification,
      text: await asText(notification),
      attachments: attachments.length ? attachments : undefined,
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

  if (email) {
    // ── 2. Send confirmation to submitter ─────────────────────────────────────
    try {
      const { error } = await resend.emails.send({
        from: `Structure India <${fromEmail}>`,
        to: [email],
        replyTo: site.email,
        subject: `We've received your enquiry: ${oneLine(title)}`,
        react: confirmation,
        text: await asText(confirmation),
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
  }

  return NextResponse.json({
    success: true,
    message: "Your enquiry has been submitted successfully.",
  });
}
