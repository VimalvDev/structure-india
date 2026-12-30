import { engineerForm } from "@/lib/site";

export type Enquiry = { inquiryType: string; title: string; name: string; company: string; email: string; phone: string; message: string; website: string };

/** Posts to /api/contact. Resolves when the team notification is sent; otherwise throws with the message the visitor should see. */
async function post(body: BodyInit, headers?: HeadersInit): Promise<"sent"> {
  const res = await fetch("/api/contact", { method: "POST", headers, body });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const fieldError = data?.errors && Object.values(data.errors)[0];
    throw new Error((fieldError as string) || data?.message || "The enquiry was not sent. Try again, or call us.");
  }
  return "sent";
}

export const sendEnquiry = (v: Enquiry, turnstileToken: string) => post(JSON.stringify({ ...v, turnstileToken }), { "Content-Type": "application/json" });

/** The engineer form, with its files, as multipart form data. */
export const sendForm = (form: FormData) => post(form);

export const ext = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";

/** The browser's check (count, total size, extension), shared with the server. Returns the message to show, or undefined. */
export function fileProblem(files: { name: string; size: number }[]) {
  const f = engineerForm.files;
  if (files.length > f.max) return `Attach up to ${f.max} files.`;
  if (files.reduce((n, x) => n + x.size, 0) > f.bytes) return "The files are over 4 MB together. Attach smaller files, or email them to us.";
  const bad = files.find((x) => !(f.ext as readonly string[]).includes(ext(x.name)));
  if (bad) return `${bad.name} is not a PDF, JPG, PNG or Excel file.`;
}

