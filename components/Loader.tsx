"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Logo } from "./Logo";

/** First visit of a session only: the line under the logo is drawn, then the sheet lifts. About one second. */
export const LOADER_SECONDS = 0.95;

export function Loader() {
  const [done, setDone] = useState(false);
  if (done) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("si-seen"))document.documentElement.dataset.seen="1";sessionStorage.setItem("si-seen","1")}catch(e){}` }} />
      <motion.div
        aria-hidden="true"
        className="loader fixed inset-0 z-[100] grid place-items-center bg-white text-red"
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ delay: 0.6, duration: 0.42, ease: [0.7, 0, 0.2, 1] }}
        onAnimationComplete={() => setDone(true)}
      >
        <Logo className="w-[min(11rem,42vw)]" line={<motion.rect x="6.8" y="297.8" height="19.2" initial={{ width: 0 }} animate={{ width: 266.4 }} transition={{ duration: 0.5, ease: [0.6, 0, 0.2, 1] }} />} />
      </motion.div>
    </>
  );
}
