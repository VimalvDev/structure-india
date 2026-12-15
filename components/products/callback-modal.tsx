"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Loader2, Phone, X } from "lucide-react"
import { isIndianMobile, normalizeIndianMobile } from "@/lib/phone"
import { EASE } from "@/lib/motion"
import { useTurnstile } from "@/components/forms/use-turnstile"

type Status = "idle" | "loading" | "success" | "error"

export default function CallbackModal({
  productName,
  isOpen,
  onClose,
}: {
  productName: string
  isOpen: boolean
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {isOpen && <Dialog key="callback" productName={productName} onClose={onClose} />}
    </AnimatePresence>
  )
}

/** Mounted only while open, so its form state resets on every open without effects. */
function Dialog({ productName, onClose }: { productName: string; onClose: () => void }) {
  const [phone, setPhone] = React.useState("")
  const [error, setError] = React.useState("")
  const [status, setStatus] = React.useState<Status>("idle")
  const turnstile = useTurnstile("product_enquiry")

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!phone.trim()) return setError("Please enter your mobile number.")
    if (!isIndianMobile(phone)) return setError("Enter a valid 10-digit Indian mobile number.")

    setError("")
    setStatus("loading")
    try {
      const res = await fetch("/api/product-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, phone: normalizeIndianMobile(phone), turnstileToken: turnstile.token() }),
      })
      const data = await res.json()
      turnstile.reset()
      if (res.ok && data.success) {
        setStatus("success")
      } else {
        setError(data.message || "Something went wrong. Please try again.")
        setStatus("error")
      }
    } catch {
      setError("Network error. Please check your connection and try again.")
      setStatus("error")
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="callback-title"
        className="relative w-full max-w-md overflow-hidden rounded-xl bg-surface p-6 shadow-[0_24px_48px_rgba(0,0,0,0.18)] sm:p-8"
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.98 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          {status === "success" ? (
            <motion.div
              key="success"
              className="flex flex-col items-center py-6 text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <motion.div
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-si-green/10"
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
              >
                <Phone className="h-6 w-6 text-si-green" />
              </motion.div>
              <h3 id="callback-title" className="text-xl font-medium text-ink">Thanks</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Our team will call you shortly about the <span className="font-medium text-ink">{productName}</span>.
              </p>
              <button type="button" onClick={onClose} className="btn btn-dark mt-6 h-10 px-6 text-sm">
                Close
              </button>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              <h3 id="callback-title" className="pr-8 text-xl font-medium text-ink sm:text-2xl">
                Interested in {productName}?
              </h3>
              <p className="mt-2 text-sm text-ink-muted">Leave your number and we&apos;ll call you back.</p>

              <form onSubmit={handleSubmit} className="mt-6" noValidate>
                <label htmlFor="callback-phone" className="mb-1.5 block text-sm font-medium text-ink">
                  Mobile number
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-ink-muted">
                    +91
                  </span>
                  <input
                    id="callback-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    autoFocus
                    placeholder="98685 25835"
                    value={phone}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "callback-error" : undefined}
                    onChange={(e) => {
                      setPhone(e.target.value)
                      if (error) setError("")
                    }}
                    className={`h-12 w-full rounded-md border bg-surface pl-12 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/50 focus:ring-2 focus:ring-ash-orange/40 ${
                      error ? "border-ash-red" : "border-line-strong"
                    }`}
                  />
                </div>
                <AnimatePresence>
                  {error && (
                    <motion.p
                      id="callback-error"
                      role="alert"
                      className="mt-1.5 text-xs text-ash-red"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <div className="mt-5">{turnstile.widget}</div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn btn-dark mt-5 w-full disabled:opacity-70"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    "Request callback"
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
