"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { EASE } from "@/lib/motion"
import { ChevronDown, Phone, X } from "lucide-react"
import { productGroups } from "@/lib/data/product-groups"
import { mainNav } from "@/lib/site"
import MobilePair from "@/components/shared/mobile-pair"


export default function MobileNavDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [productsOpen, setProductsOpen] = React.useState(false)

  React.useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [isOpen, onClose])

  const links = [...mainNav, { label: "Certifications", href: "/certifications" }]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="drawer"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-4 sm:px-6">
            <Link href="/" onClick={onClose} className="flex items-center gap-3">
              <Image src="/ash-logo.png" alt="Ash" width={1912} height={823} className="h-8 w-auto" />
              <span className="text-[15px] font-semibold text-ink">Structure India</span>
            </Link>
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-surface-alt"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 pt-2 sm:px-6" aria-label="Mobile">
            <motion.ul
              className="divide-y divide-line"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
            >
              {links.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } }}
                >
                  {item.label === "Products" ? (
                    <>
                      <button
                        className="flex w-full items-center justify-between py-4 text-left text-2xl font-medium tracking-[-0.02em] text-ink"
                        onClick={() => setProductsOpen((v) => !v)}
                        aria-expanded={productsOpen}
                      >
                        Products
                        <ChevronDown
                          className={`h-5 w-5 text-ink-muted transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`}
                          strokeWidth={1.5}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {productsOpen && (
                          <motion.ul
                            className="overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                          >
                            <li>
                              <Link href="/products" onClick={onClose} className="block py-2 text-base text-ink">
                                All products
                              </Link>
                            </li>
                            {productGroups.map((g) => (
                              <li key={g.id}>
                                <Link href={`/products#${g.id}`} onClick={onClose} className="block py-2 text-base text-ink-muted">
                                  {g.label}
                                </Link>
                              </li>
                            ))}
                            <li className="h-3" aria-hidden="true" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} onClick={onClose} className="block py-4 text-2xl font-medium tracking-[-0.02em] text-ink">
                      {item.label}
                    </Link>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </nav>

          <div className="grid gap-3 border-t border-line p-4 sm:p-6">
            <p className="flex h-12 items-center justify-center gap-2 rounded-full bg-surface text-[15px] font-medium text-ink">
              <Phone className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <MobilePair linkClassName="hover:text-ash-orange-deep" />
            </p>
            <Link href="/contact?type=quote" onClick={onClose} className="btn btn-dark w-full">
              Request a quote
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
