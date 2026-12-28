"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { catalogues, site } from "@/lib/site";
import { LOADER_SECONDS } from "./Loader";

export function Hero() {
  // The products rise into place once, after the loader if there is one.
  const [delay, setDelay] = useState<number | null>(null);
  useEffect(() => { setDelay(document.documentElement.dataset.seen ? 0 : LOADER_SECONDS - 0.25); }, []);

  return (
    <section className="relative isolate overflow-hidden bg-[#e9ebee]">
      {/* Soft studio light behind the products */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_72%_38%,#fbfcfc_0%,#eff1f3_46%,#e4e7ea_100%)]" />
      <div className="wrap relative lg:h-[clamp(37rem,calc(100svh-5rem),51.25rem)]">
        <div className="relative z-10 pt-12 sm:pt-16 lg:flex lg:h-[calc(100%-7.25rem)] lg:w-[57%] lg:flex-col lg:justify-center lg:pt-0">
          <h1 className="text-[clamp(3.1rem,1.4rem+7.4vw,4.6rem)] leading-[.94] tracking-[-0.022em] lg:text-[clamp(4.2rem,6.5vw,6.1rem)]">Earthing and lightning protection</h1>
          <p className="mt-6 max-w-[42ch] text-[1.1875rem] leading-normal text-[#454b57]">Ash® electrodes, Stormflash arresters and every clamp and joint between them. Made in Ghaziabad since {site.since}.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/products" className="btn btn-red">See all products</Link>
            <a href={catalogues[0].file} download className="flex items-center gap-2.5 font-semibold underline decoration-2 underline-offset-[6px] hover:no-underline"><Download aria-hidden className="size-5" />Download catalogue</a>
          </div>
        </div>
        <motion.div className="pointer-events-none relative -mx-3 mt-8 lg:absolute lg:bottom-[7.25rem] lg:right-[clamp(1.125rem,3.4vw,3rem)] lg:mx-0 lg:mt-0 lg:h-[calc(100%-9.5rem)]" initial={{ y: 70 }} animate={{ y: delay === null ? 70 : 0 }} transition={{ delay: delay ?? 0, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}>
          <Image src="/img/hero/products.webp" alt="Ash G.I. and copper earthing electrodes with a Stormflash 60 lightning arrester" width={1152} height={1365} priority sizes="(min-width:1024px) 48vw, 100vw" className="h-[25rem] w-full object-cover object-top sm:h-[32rem] lg:h-full lg:w-auto lg:max-w-none" />
        </motion.div>
      </div>
    </section>
  );
}
