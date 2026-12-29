"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { base } from "@/lib/motion";
import { site } from "@/lib/site";
import { Button } from "./ui";

/** Phones and tablets: "Ask for a price" and "Call" slide up once the top of the page (with #product-actions) scrolls away, and step aside near the footer and while the menu is open. */
export function MobileBar({ slug }: { slug: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const actions = document.getElementById("product-actions"), footer = document.querySelector("footer");
    if (!actions || !footer) return;
    let past = false, end = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === actions) past = !e.isIntersecting && e.boundingClientRect.top < 0;
        else end = e.isIntersecting;
      }
      setShow(past && !end);
    });
    io.observe(actions);
    io.observe(footer);
    return () => io.disconnect();
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="mobile-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={base}>
          <div className="wrap flex gap-3 py-3">
            <Button href={`/contact?product=${slug}`} className="flex-1">Ask for a price</Button>
            <Button href={site.mobile.href} variant="line" className="flex-1"><Phone aria-hidden />Call</Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
