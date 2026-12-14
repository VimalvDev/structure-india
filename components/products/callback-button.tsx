"use client"

import * as React from "react"
import { Phone } from "lucide-react"
import CallbackModal from "@/components/products/callback-modal"

export default function CallbackButton({ productName }: { productName: string }) {
  const [open, setOpen] = React.useState(false)
  const close = React.useCallback(() => setOpen(false), [])

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-outline">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Request a callback
      </button>
      <CallbackModal productName={productName} isOpen={open} onClose={close} />
    </>
  )
}
