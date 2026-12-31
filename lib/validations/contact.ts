import { z } from "zod/v4";
import { engineerForm } from "@/lib/site";
import { ext, fileProblem } from "@/lib/enquiry";

export const contactSchema = z.object({
  inquiryType: z
    .string()
    .min(1, "Please select an enquiry type."),
  title: z
    .string()
    .min(1, "Title is required.")
    .max(200, "Title must be under 200 characters."),
  name: z
    .string()
    .min(1, "Name is required.")
    .max(100, "Name must be under 100 characters."),
  company: z
    .string()
    .trim()
    .max(120, "Company must be under 120 characters.")
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .max(20, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .min(1, "Message is required.")
    .max(5000, "Message must be under 5000 characters."),
  website: z.string().optional(),
  turnstileToken: z.string().min(1, "Verification required."),
});

export type ContactPayload = z.infer<typeof contactSchema>;

/** The website chat: the same fields and limits, but the phone is required and the email is optional. */
export const chatSchema = contactSchema.extend({
  source: z.literal("chat"),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .refine((p) => p.replace(/\D/g, "").length >= 7, "Phone number is required."),
  email: z
    .string()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
});

/** /talk-to-our-engineers, sent as multipart form data. The files are checked separately by checkFiles. */
export const engineerSchema = z.object({
  help: z.enum(engineerForm.help, "Choose what you need help with."),
  name: z.string().trim().min(1, "Name is required.").max(100, "Name must be under 100 characters."),
  phone: z.string().trim().min(6, "Phone number is required.").max(20, "Phone number is too long."),
  email: z.string().min(1, "Email is required.").email("Please enter a valid email address."),
  company: z.string().trim().max(120, "Company must be under 120 characters.").optional().or(z.literal("")),
  city: z.string().trim().min(1, "Site city and state are required.").max(120, "Site city and state must be under 120 characters."),
  soil: z.enum(engineerForm.soil, "Choose the soil."),
  load: z.string().trim().max(200, "Connected load must be under 200 characters.").optional().or(z.literal("")),
  resistance: z.string().trim().max(40, "Resistance must be under 40 characters.").optional().or(z.literal("")),
  time: z.enum(engineerForm.time, "Choose a time to call."),
  message: z.string().trim().min(1, "Site details are required.").max(5000, "Site details must be under 5000 characters."),
  website: z.string().optional(),
  turnstileToken: z.string().min(1, "Verification required."),
});

export type EngineerPayload = z.infer<typeof engineerSchema>;

// The first bytes of each allowed file type, so a renamed file is refused.
const magic: Record<string, number[]> = { pdf: [0x25, 0x50, 0x44, 0x46], png: [0x89, 0x50, 0x4e, 0x47], jpg: [0xff, 0xd8, 0xff], jpeg: [0xff, 0xd8, 0xff], xlsx: [0x50, 0x4b, 0x03, 0x04], xls: [0xd0, 0xcf, 0x11, 0xe0] };
/** Server check: the browser's rules, then the file's own first bytes. Returns the problem, or the files ready to attach. */
export async function checkFiles(files: File[]): Promise<{ error: string } | { files: { filename: string; content: Buffer }[] }> {
  const real = files.filter((x) => x.size > 0);
  const problem = fileProblem(real);
  if (problem) return { error: problem };
  const out = [];
  for (const x of real) {
    const content = Buffer.from(await x.arrayBuffer());
    if (!magic[ext(x.name)].every((b, i) => content[i] === b)) return { error: `${x.name} is not a PDF, JPG, PNG or Excel file.` };
    out.push({ filename: x.name.replace(/[^\w.\- ()]+/g, "_").slice(-120), content });
  }
  return { files: out };
}
