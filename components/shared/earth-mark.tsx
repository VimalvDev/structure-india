/** Signature detail: the electrical earth symbol. Used as the section-label marker. */
export default function EarthMark({ className = "h-3.5 w-3.5 text-ash-orange" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 1v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 7h12M4.5 10h7M6.75 13h2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/** Section eyebrow: monospace technical micro-label, e.g. "01 // Catalogue". No marker glyph. */
export function Label({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${dark ? "text-white/45" : "text-black/45"}`}>
      {children}
    </p>
  )
}
