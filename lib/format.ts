/** "Monday, 14 December 2026 at 4:05 pm" in India Standard Time. */
export function formatTimestampIST(date = new Date()): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

/** Escape user input before interpolating it into an HTML string. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Mask an email for logs: "user@example.com" → "us***@ex***.com" */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return "***";
  const [host, ...tld] = domain.split(".");
  return `${local.slice(0, 2)}***@${host.slice(0, 2)}***.${tld.join(".")}`;
}
