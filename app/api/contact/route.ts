import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import { contactSchema } from "@/lib/validations/contact";
import InquiryNotification from "@/lib/email/templates/inquiry-notification";
import InquiryConfirmation from "@/lib/email/templates/inquiry-confirmation";

import { checkRateLimit } from "@/lib/ratelimit";
import { verifyTurnstileToken } from "@/lib/turnstile";

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Mask email for safe logging: "user@example.com" → "us***@ex***.com" */
function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return "***";
  const domainParts = domain.split(".");
  const maskedLocal = local.slice(0, 2) + "***";
  const maskedDomain =
    domainParts[0].slice(0, 2) + "***." + domainParts.slice(1).join(".");
  return `${maskedLocal}@${maskedDomain}`;
}

function formatTimestampIST(): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

// ─── Route Handler ───────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  // Rate limiting
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";

  const { success: rateLimitSuccess } = await checkRateLimit(ip);
  if (!rateLimitSuccess) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please try again in a few minutes.",
      },
      { status: 429 }
    );
  }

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
  const submittedAt = formatTimestampIST();

  // ── 0. Anti-Spam Checks ───────────────────────────────────────────────────

  // Honeypot check
  if (website) {
    // A bot filled in the hidden field. Silently return success to avoid signaling the bot.
    console.debug(`[contact/route] Honeypot triggered by IP: ${ip} | Submitter: ${maskEmail(email)}`);
    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
    });
  }

  // Turnstile verification
  const isTurnstileValid = await verifyTurnstileToken(turnstileToken, ip);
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

  // ── 1. Send notification to team ──────────────────────────────────────────
  try {
    const { error } = await resend.emails.send({
      from: `Structure India <${fromEmail}>`,
      to: [notificationEmail],
      replyTo: email,
      subject: `New Inquiry: ${inquiryType} — ${title}`,
      react: InquiryNotification({
        inquiryType,
        title,
        name,
        email,
        phone: phone ?? "",
        message,
        submittedAt,
      }),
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
            "Something went wrong sending your inquiry. Please try again or contact us directly.",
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
          "Something went wrong sending your inquiry. Please try again or contact us directly.",
      },
      { status: 500 }
    );
  }

  // ── 2. Send confirmation to submitter ─────────────────────────────────────
  try {
    const { error } = await resend.emails.send({
      from: `Structure India <${fromEmail}>`,
      to: [email],
      subject: `We've received your inquiry — ${title}`,
      react: InquiryConfirmation({
        name,
        inquiryType,
        title,
      }),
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
    message: "Your inquiry has been submitted successfully.",
  });
}
