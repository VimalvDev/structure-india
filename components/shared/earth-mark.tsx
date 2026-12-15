/** Signature detail: the electrical earth symbol. Used as the section-label marker. */
export default function EarthMark({ className = "h-3.5 w-3.5 text-ash-orange" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 1v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 7h12M4.5 10h7M6.75 13h2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-sm font-medium ${dark ? "text-dim-2" : "text-ink-muted"}`}>
      <span className="h-2 w-2 shrink-0 bg-ash-orange" aria-hidden="true" />
      {children}
    </p>
  )
}
