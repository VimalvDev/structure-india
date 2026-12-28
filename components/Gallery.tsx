"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { image, type Product } from "@/lib/products";
import { ProductPicture } from "./ui";

export function Gallery({ p }: { p: Product }) {
  const all = p.gallery ?? [{ src: image(p.image), label: p.name, photo: false }];
  const [i, setI] = useState(0);
  const now = all[i];
  return (
    <figure>
      <ProductPicture name={`product-${p.slug}`}><div className="relative aspect-square overflow-hidden bg-mist">
        <AnimatePresence initial={false}>
          <motion.div key={now.src} className={`absolute inset-0 ${now.photo ? "bg-white shadow-[inset_0_0_0_1px_var(--color-line)]" : ""}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Image src={now.src} alt={`Ash® ${p.name}: ${now.label}`} fill priority sizes="(min-width:1024px) 50vw, 100vw" className={`object-contain ${now.photo ? "p-6" : now.src.includes("electrode-top") ? "object-bottom" : ""}`} />
          </motion.div>
        </AnimatePresence>
      </div></ProductPicture>
      <figcaption className="mt-3 text-base text-muted">{now.label}</figcaption>
      {all.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {all.map((g, n) => (<button key={g.src} type="button" aria-label={`Show picture: ${g.label}`} aria-pressed={n === i} onClick={() => setI(n)} className={`relative size-[5.25rem] ${g.photo ? "bg-white" : "bg-mist"} ${n === i ? "shadow-[inset_0_0_0_3px_var(--color-red)]" : "shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_2px_#9aa1ac]"}`}><Image src={g.src} alt="" fill sizes="84px" className="object-contain p-1.5" /></button>))}
        </div>
      )}
    </figure>
  );
}
