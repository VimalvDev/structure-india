"use client"

import React, { useState } from "react"
import Script from "next/script"
import { ArrowRight, CheckCircle2 } from "lucide-react"

declare global {
  interface Window {
    turnstile?: {
      getResponse: () => string
      reset: () => void
    }
  }
}

type FormData = {
  inquiryType: string
  title: string
  name: string
  email: string
  phone: string
  message: string
  website?: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

export const INQUIRY_OPTIONS = [
  "Request a Quotation",
  "New Project / Tender Enquiry",
  "Datasheet / Certificate Request",
  "Existing Order / PO Support",
  "AMC & Service Request",
  "Report an Issue",
  "Other",
]

export default function ContactForm({
  defaultInquiry = "",
  defaultTitle = "",
}: {
  defaultInquiry?: string
  defaultTitle?: string
} = {}) {
  const [formData, setFormData] = useState<FormData>({
    inquiryType: defaultInquiry,
    title: defaultTitle,
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.inquiryType) {
      newErrors.inquiryType = "Please select an inquiry type."
    }
    if (!formData.title.trim()) {
      newErrors.title = "Title is required."
    }
    if (!formData.name.trim()) {
      newErrors.name = "Name is required."
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address."
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required."
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setIsSubmitting(true)
    setErrors({})

    // Capture Turnstile token from the widget
    let turnstileToken = ""
    if (typeof window !== "undefined" && window.turnstile) {
      turnstileToken = window.turnstile.getResponse()
    }

    const payload = {
      ...formData,
      turnstileToken,
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        if (typeof window !== "undefined" && window.turnstile) {
          window.turnstile.reset()
        }
        
        // Map server-side field errors back into form state
        if (data.errors && typeof data.errors === "object") {
          setErrors(data.errors as FormErrors & { turnstileToken?: string })
        } else {
          setErrors({ message: data.message || "Something went wrong. Please try again." })
        }
        setIsSubmitting(false)
        return
      }

      setIsSubmitting(false)
      setIsSuccess(true)
      setFormData({
        inquiryType: "",
        title: "",
        name: "",
        email: "",
        phone: "",
        message: "",
        website: "",
      })

      if (typeof window !== "undefined" && window.turnstile) {
        window.turnstile.reset()
      }

      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false)
      }, 5000)
    } catch {
      setErrors({ message: "Network error. Please check your connection and try again." })
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-si-green" />
        <h3 className="mb-2 text-xl font-medium text-ink">Thank you for reaching out</h3>
        <p className="text-ink-muted">
          Your inquiry has been successfully submitted. Our team will review your message and get back to you shortly.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="mt-8 rounded-md bg-surface-alt px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange/50"
        >
          Submit Another Inquiry
        </button>
      </div>
    )
  }

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-line bg-surface p-6 sm:p-10">
        {/* Honeypot field - Visually hidden to humans, but bots will fill it */}
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", opacity: 0 }}
        />
      <div className="space-y-6">
        <div>
          <label htmlFor="inquiryType" className="mb-2 block text-sm font-medium text-ink">
            Inquiry type <span className="text-ash-red">*</span>
          </label>
          <select
            id="inquiryType"
            name="inquiryType"
            value={formData.inquiryType}
            onChange={handleChange}
            className={`w-full rounded-md border ${
              errors.inquiryType ? "border-red-500" : "border-line-strong"
            } bg-paper px-4 py-3.5 text-ink outline-none transition-colors focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange`}
          >
            <option value="" disabled>
              Select an option
            </option>
            {INQUIRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.inquiryType && (
            <p className="mt-1.5 text-sm text-ash-red">{errors.inquiryType}</p>
          )}
        </div>

        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-ink">
            Title <span className="text-ash-red">*</span>
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Brief subject of your query"
            value={formData.title}
            onChange={handleChange}
            className={`w-full rounded-md border ${
              errors.title ? "border-red-500" : "border-line-strong"
            } bg-paper px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-muted/50 focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange`}
          />
          {errors.title && <p className="mt-1.5 text-sm text-ash-red">{errors.title}</p>}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
              Name <span className="text-ash-red">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                errors.name ? "border-red-500" : "border-line-strong"
              } bg-paper px-4 py-3 text-ink outline-none transition-colors focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange`}
            />
            {errors.name && <p className="mt-1.5 text-sm text-ash-red">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
              Email <span className="text-ash-red">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-md border ${
                errors.email ? "border-red-500" : "border-line-strong"
              } bg-paper px-4 py-3 text-ink outline-none transition-colors focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange`}
            />
            {errors.email && <p className="mt-1.5 text-sm text-ash-red">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-ink">
            Phone <span className="text-ink-muted/70 font-normal ml-1">(Optional)</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full rounded-md border border-line-strong bg-paper px-4 py-3 text-ink outline-none transition-colors focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange`}
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
            Message <span className="text-ash-red">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Describe your query in detail"
            value={formData.message}
            onChange={handleChange}
            className={`w-full resize-y rounded-md border ${
              errors.message ? "border-red-500" : "border-line-strong"
            } bg-paper px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-muted/50 focus-visible:border-ash-orange focus-visible:ring-1 focus-visible:ring-ash-orange`}
          />
          {errors.message && <p className="mt-1.5 text-sm text-ash-red">{errors.message}</p>}
        </div>
      </div>

      {/* Cloudflare Turnstile Widget */}
      <div className="pt-2">
        <div 
          className="cf-turnstile" 
          data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
        ></div>
        {(errors as any).turnstileToken && (
          <p className="mt-1.5 text-sm text-ash-red">{(errors as any).turnstileToken}</p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ash-orange/50 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? "Submitting..." : "Submit Inquiry"}
          {!isSubmitting && <ArrowRight className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
    </form>
    </>
  )
}
