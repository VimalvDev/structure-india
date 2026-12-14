"use client"

import * as React from "react"
import Script from "next/script"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { EASE } from "@/lib/motion"

declare global {
  interface Window {
    turnstile?: {
      getResponse: () => string
      reset: () => void
    }
  }
}

/** Values the /contact?type= query maps onto. Keep in sync with app/contact/page.tsx. */
export const INQUIRY_OPTIONS = [
  "Request a Quotation",
  "New Project / Tender Enquiry",
  "Datasheet / Certificate Request",
  "Existing Order / PO Support",
  "AMC & Service Request",
  "Report an Issue",
  "Other",
] as const

type Fields = {
  inquiryType: string
  title: string
  name: string
  email: string
  phone: string
  message: string
  /** Honeypot: hidden from people, filled by bots */
  website: string
}
type FieldErrors = Partial<Record<keyof Fields | "turnstileToken", string>>

const EMPTY: Fields = { inquiryType: "", title: "", name: "", email: "", phone: "", message: "", website: "" }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f: Fields): FieldErrors {
  const e: FieldErrors = {}
  if (!f.inquiryType) e.inquiryType = "Please select an inquiry type."
  if (!f.title.trim()) e.title = "Title is required."
  if (!f.name.trim()) e.name = "Name is required."
  if (!f.email.trim()) e.email = "Email is required."
  else if (!EMAIL_RE.test(f.email)) e.email = "Please enter a valid email address."
  if (!f.message.trim()) e.message = "Message is required."
  return e
}

const inputCls = (invalid: boolean) =>
  `w-full rounded-md border bg-paper px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-muted/50 focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange ${
    invalid ? "border-ash-red" : "border-line-strong"
  }`

export default function ContactForm({ defaultInquiry = "", defaultTitle = "" }: { defaultInquiry?: string; defaultTitle?: string }) {
  const [fields, setFields] = React.useState<Fields>({ ...EMPTY, inquiryType: defaultInquiry, title: defaultTitle })
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [sent, setSent] = React.useState(false)

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name as keyof Fields
    setFields((prev) => ({ ...prev, [name]: e.target.value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) return

    setSubmitting(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, turnstileToken: window.turnstile?.getResponse() ?? "" }),
      })
      const data = await res.json()
      window.turnstile?.reset()

      if (!res.ok) {
        setErrors(data.errors && typeof data.errors === "object" ? data.errors : { message: data.message || "Something went wrong. Please try again." })
        return
      }
      setFields(EMPTY)
      setSent(true)
    } catch {
      setErrors({ message: "Network error. Please check your connection and try again." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center"
          >
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
            >
              <CheckCircle2 className="mb-4 h-12 w-12 text-si-green" aria-hidden="true" />
            </motion.span>
            <h3 className="mb-2 text-xl font-medium text-ink">Thank you for reaching out</h3>
            <p className="text-ink-muted">
              Your inquiry has been submitted. Our team will review your message and get back to you shortly.
            </p>
            <button type="button" onClick={() => setSent(false)} className="btn btn-outline mt-8 h-10 text-sm">
              Submit another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="relative space-y-6 rounded-2xl border border-line bg-surface p-6 sm:p-10"
          >
            <input
              type="text"
              name="website"
              value={fields.website}
              onChange={onChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] opacity-0"
            />

            <Field id="inquiryType" label="Inquiry type" required error={errors.inquiryType}>
              <select id="inquiryType" name="inquiryType" value={fields.inquiryType} onChange={onChange} className={`${inputCls(!!errors.inquiryType)} py-3.5`}>
                <option value="" disabled>
                  Select an option
                </option>
                {INQUIRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="title" label="Title" required error={errors.title}>
              <input id="title" name="title" type="text" placeholder="Brief subject of your query" value={fields.title} onChange={onChange} className={inputCls(!!errors.title)} />
            </Field>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Field id="name" label="Name" required error={errors.name}>
                <input id="name" name="name" type="text" autoComplete="name" value={fields.name} onChange={onChange} className={inputCls(!!errors.name)} />
              </Field>
              <Field id="email" label="Email" required error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" value={fields.email} onChange={onChange} className={inputCls(!!errors.email)} />
              </Field>
            </div>

            <Field id="phone" label="Phone" hint="(Optional)" error={errors.phone}>
              <input id="phone" name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={onChange} className={inputCls(!!errors.phone)} />
            </Field>

            <Field id="message" label="Message" required error={errors.message}>
              <textarea id="message" name="message" rows={5} placeholder="Describe your query in detail" value={fields.message} onChange={onChange} className={`${inputCls(!!errors.message)} resize-y`} />
            </Field>

            <div className="pt-2">
              <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
              <ErrorText id="turnstile-error" message={errors.turnstileToken} />
            </div>

            <div className="pt-2">
              <button type="submit" disabled={submitting} className="btn btn-dark w-full px-8 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit inquiry
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </>
  )
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: React.ReactElement<{ "aria-invalid"?: boolean; "aria-describedby"?: string }>
}) {
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label} {required && <span className="text-ash-red">*</span>}
        {hint && <span className="ml-1 font-normal text-ink-muted/70">{hint}</span>}
      </label>
      {React.cloneElement(children, { "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}
      <ErrorText id={errorId} message={error} />
    </div>
  )
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          className="mt-1.5 text-sm text-ash-red"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}
