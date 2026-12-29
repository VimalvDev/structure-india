"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { base } from "@/lib/motion";
import { image, type Product } from "@/lib/products";
import { Models, ProductPicture } from "./ui";

export function Gallery({ p }: { p: Product }) {
  const all = p.gallery ?? [{ src: image(p.image), label: p.name, photo: false }];
  const [i, setI] = useState(0);
  const now = all[i];
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const swiped = useRef(false);
  const go = (n: number) => setI((n + all.length) % all.length);
  // Arrow keys step through the pictures, from the main picture or the thumbnails.
  const onKey = (e: KeyboardEvent, focusThumb: boolean) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || all.length < 2) return;
    e.preventDefault();
    const n = (i + step + all.length) % all.length;
    setI(n);
    if (focusThumb) thumbs.current[n]?.focus();
  };

  return (
    <figure>
      <ProductPicture name={`product-${p.slug}`}>
        <motion.div className="group relative aspect-square overflow-hidden bg-mist" style={{ touchAction: "pan-y" }}
          onPanEnd={(_, info) => { if (all.length > 1 && Math.abs(info.offset.x) > 40 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) { swiped.current = true; go(i + (info.offset.x < 0 ? 1 : -1)); } }}>
          <AnimatePresence initial={false}>
            <motion.div key={now.src} className={`absolute inset-0 ${now.photo ? "bg-white shadow-[inset_0_0_0_1px_var(--color-line)]" : ""}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Image src={now.src} alt={`${p.name}: ${now.label}`} fill priority sizes="(min-width:1024px) 50vw, 100vw" className={`object-contain ${now.photo ? "p-6" : now.src.includes("electrode-top") ? "object-bottom" : ""}`} />
            </motion.div>
          </AnimatePresence>
          <button type="button" aria-label={`Enlarge picture: ${now.label}`} aria-haspopup="dialog" className="absolute inset-0 cursor-zoom-in outline-offset-[-4px]" onKeyDown={(e) => onKey(e, false)}
            onPointerDown={() => { swiped.current = false; }} onClick={() => { if (!swiped.current) dialog.current?.showModal(); }}>
            <span className="absolute bottom-3 right-3 grid size-11 place-items-center bg-white/90 text-ink opacity-70 transition-opacity duration-150 group-hover:opacity-100"><Maximize2 aria-hidden className="size-5" /></span>
          </button>
        </motion.div>
      </ProductPicture>
      {now.label !== p.name && <figcaption className="mt-3 text-base text-muted"><Models text={now.label} /></figcaption>}
      {all.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {all.map((g, n) => (
            <button key={g.src} ref={(el) => { thumbs.current[n] = el; }} type="button" aria-label={`Show picture: ${g.label}`} aria-pressed={n === i} onClick={() => setI(n)} onKeyDown={(e) => onKey(e, true)}
              className={`relative size-[5.25rem] ${g.photo ? "bg-white" : "bg-mist"} shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_2px_#9aa1ac]`}>
              <Image src={g.src} alt="" fill sizes="84px" className="object-contain p-1.5" />
              {/* The red frame slides to the chosen thumbnail. */}
              {n === i && <motion.span layoutId={`gallery-frame-${p.slug}`} aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_3px_var(--color-red)]" transition={base} />}
            </button>
          ))}
        </div>
      )}
      {/* Enlarged picture. The native dialog closes on Esc and returns focus to the picture. */}
      <dialog ref={dialog} aria-label={`${p.name}: ${now.label}`} className="gallery-dialog m-auto w-[min(94vw,60rem)] max-w-none bg-white p-0 backdrop:bg-ink/80" onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="relative h-[min(78svh,56rem)]"><Image src={now.src} alt={`${p.name}: ${now.label}`} fill sizes="94vw" className="object-contain p-6" /></div>
        <div className="flex items-center justify-between gap-4 border-t border-line pl-5">
          <p className="text-base text-muted"><Models text={now.label} /></p>
          <button type="button" autoFocus aria-label="Close" className="grid size-12 place-items-center hover:bg-mist" onClick={() => dialog.current?.close()}><X aria-hidden /></button>
        </div>
      </dialog>
    </figure>
  );
}
