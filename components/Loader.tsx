"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BASE, SLOW, base, slow } from "@/lib/motion";
import { SI_VIEWBOX, siDot, siPaths } from "./SiLogo";

/** First visit of a session only: the SI mark draws itself, then the sheet lifts. About one second. */
export const LOADER_SECONDS = SLOW + BASE;

export function Loader() {
  const [done, setDone] = useState(false);
  if (done) return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("si-seen"))document.documentElement.dataset.seen="1";sessionStorage.setItem("si-seen","1")}catch(e){}` }} />
      <motion.div
        aria-hidden="true"
        className="loader fixed inset-0 z-[100] grid place-items-center bg-white text-si"
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ ...base, delay: SLOW }}
        onAnimationComplete={() => setDone(true)}
      >
        <svg viewBox={SI_VIEWBOX} className="w-[min(7rem,30vw)]" fill="none" stroke="currentColor" strokeWidth="14.55" strokeLinecap="round" strokeLinejoin="round">
          {siPaths.map((d) => <motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={slow} />)}
          <motion.circle {...siDot} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={slow} />
        </svg>
      </motion.div>
    </>
  );
}
