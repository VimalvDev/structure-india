import { Reveal } from "@/components/motion/reveal"
import { Label } from "@/components/shared/earth-mark"

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  action,
}: {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: "left" | "split"
  dark?: boolean
  action?: React.ReactNode
}) {
  const titleCls = `mt-4 text-[32px] leading-[1.1] sm:text-[40px] lg:text-[48px] ${dark ? "text-dim" : "text-ink"}`
  const introCls = `text-[17px] leading-[1.65] ${dark ? "text-dim-2" : "text-ink-muted"}`

  if (align === "split") {
    return (
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          {eyebrow && <Label dark={dark}>{eyebrow}</Label>}
          <h2 className={titleCls}>{title}</h2>
        </div>
        <div className="lg:col-span-5 lg:pb-2">
          {intro && <p className={introCls}>{intro}</p>}
          {action && <div className="mt-5">{action}</div>}
        </div>
      </Reveal>
    )
  }
  return (
    <Reveal className="max-w-3xl">
      {eyebrow && <Label dark={dark}>{eyebrow}</Label>}
      <h2 className={titleCls}>{title}</h2>
      {intro && <p className={`mt-5 ${introCls}`}>{intro}</p>}
      {action && <div className="mt-6">{action}</div>}
    </Reveal>
  )
}
