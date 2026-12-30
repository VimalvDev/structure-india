"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircleQuestion, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { base } from "@/lib/motion";
import { site } from "@/lib/site";
import { OPEN_HELP } from "./HelpBox";
import { Button } from "./ui";

/** Phones and tablets: "Ask for a price", "Call" and "Quick answers" (the floating button is desktop only) slide up once the top of the page (with #product-actions) scrolls away, and step aside near the footer and while the menu is open. */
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
          <div className="wrap flex gap-2 py-3 [&_.btn]:px-3 [&_.btn]:text-center [&_.btn]:text-[0.9375rem]">
            <Button href={`/contact?product=${slug}`} className="flex-[1.2]">Ask for a price</Button>
            <Button href={site.mobile.href} variant="line" className="flex-[0.8]"><Phone aria-hidden />Call</Button>
            <Button variant="line" className="flex-[1.2]" onClick={() => window.dispatchEvent(new Event(OPEN_HELP))}><MessageCircleQuestion aria-hidden className="max-xs:hidden" />Quick answers</Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
