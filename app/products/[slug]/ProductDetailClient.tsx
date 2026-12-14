"use client"

import * as React from "react"
import { Phone } from "lucide-react"
import CallbackModal from "@/components/products/CallbackModal"

export default function ProductDetailClient({ productName }: { productName: string }) {
  const [modalOpen, setModalOpen] = React.useState(false)

  return (
    <>
      <button type="button" onClick={() => setModalOpen(true)} className="btn btn-outline">
        <Phone className="h-4 w-4" aria-hidden="true" />
        Request a callback
      </button>
      <CallbackModal productName={productName} isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
