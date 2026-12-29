export type Enquiry = { inquiryType: string; title: string; name: string; company: string; email: string; phone: string; message: string; website: string };

/** Posts to /api/contact. Resolves when the team notification is sent; otherwise throws with the message the visitor should see. */
export async function sendEnquiry(v: Enquiry, turnstileToken: string): Promise<"sent"> {
  const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, turnstileToken }) });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const fieldError = data?.errors && Object.values(data.errors)[0];
    throw new Error((fieldError as string) || data?.message || "The enquiry was not sent. Try again, or call us.");
  }
  return "sent";
}
