/** "28 Dec 2026, 4:10 pm IST" in India Standard Time. */
export function formatTimestampIST(date = new Date()): string {
  return `${new Intl.DateTimeFormat("en-IN", {
    day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata",
  }).format(date)} IST`;
}

/** Mask an email for logs: "user@example.com" → "us***@ex***.com" */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return "***";
  const [host, ...tld] = domain.split(".");
  return `${local.slice(0, 2)}***@${host.slice(0, 2)}***.${tld.join(".")}`;
}
