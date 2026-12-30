"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Models } from "./ui";

/** `link`, if given, is the part of the answer that links to `href` (default /clients). */
export function Faqs({ items }: { items: { q: string; a: string; link?: string; href?: string }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div className="border-t border-line">
      {items.map((f, i) => (
        <div key={f.q} className="border-b border-line">
          <h3>
            <button type="button" className="flex w-full items-start justify-between gap-6 py-5 text-left font-semibold" aria-expanded={open === i} aria-controls={`${id}-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {f.q}<Plus aria-hidden className={`size-6 flex-none text-red transition-transform ${open === i ? "rotate-45" : ""}`} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === i && (<motion.div id={`${id}-${i}`} className="overflow-hidden" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}><p className="max-w-[68ch] pb-6 text-muted">{f.link ? f.a.split(f.link).map((t, k) => <span key={k}>{k > 0 && <Link href={f.href ?? "/clients"} className="link">{f.link}</Link>}<Models text={t} /></span>) : <Models text={f.a} />}</p></motion.div>)}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
