import { site } from "@/lib/site";

// Comma-separated; defaults to the production domain. Set to "localhost" in .env.local for dev.
const HOSTNAMES = new Set(
  (process.env.TURNSTILE_HOSTNAMES ?? new URL(site.domain).hostname)
    .split(",")
    .map((h) => h.trim())
    .filter(Boolean)
);

export async function verifyTurnstileToken(token: string, ip: string, action: string): Promise<boolean> {
  if (!token || token.length > 2048 || HOSTNAMES.size === 0) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY!,
        response: token,
        remoteip: ip,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return false;

    const data = await response.json();
    // Action + hostname stop tokens minted on another page or site from being replayed here.
    return data.success === true && data.action === action && HOSTNAMES.has(data.hostname);
  } catch (error) {
    console.error("[turnstile] Verification error:", error);
    // Fail closed on error to prevent bots from bypassing if Cloudflare is unreachable
    return false;
  }
}
