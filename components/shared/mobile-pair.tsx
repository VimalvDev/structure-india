import { site } from "@/lib/site"

const [a, b] = [site.phones[1], site.phones[2]]
// The partners' mobiles share all but the last two digits, so show "+91 98685 25835 / 36".
// If they ever stop sharing that prefix, print the second number in full rather than a wrong short form.
const short = a.display.slice(0, -2) === b.display.slice(0, -2) ? b.display.slice(-2) : b.display

/** Both partners' mobile numbers, each its own tel: link. Inherits colour; the slash is dimmed. */
export default function MobilePair({ linkClassName = "" }: { linkClassName?: string }) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      <a href={a.href} className={linkClassName}>
        {a.display}
      </a>
      <span className="mx-1.5 opacity-40" aria-hidden="true">/</span>
      <a href={b.href} aria-label={b.display} className={linkClassName}>
        {short}
      </a>
    </span>
  )
}
