"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { base } from "@/lib/motion";
import { categories, type CategoryId } from "@/lib/products";

/** /products: the three groups stay under the header, and the red line marks the group being read. */
export function GroupBar() {
  const [current, setCurrent] = useState<CategoryId>(categories[0].id);
  useEffect(() => {
    const on = () => {
      let id = categories[0].id;
      for (const c of categories) if ((document.getElementById(c.id)?.getBoundingClientRect().top ?? 1e9) <= 170) id = c.id;
      setCurrent(id);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav aria-label="Product groups" className="follow-header sticky top-[4.25rem] z-30 border-b border-line bg-white lg:top-20">
      <ul className="wrap flex gap-7 overflow-x-auto whitespace-nowrap sm:gap-10">
        {categories.map((c) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={current === c.id ? "true" : undefined} className={`relative flex min-h-12 items-center font-medium transition-colors duration-150 hover:text-red-dark ${current === c.id ? "text-ink" : "text-muted"}`}>
              {c.short}
              {current === c.id && <motion.span layoutId="group-bar" className="absolute inset-x-0 bottom-0 h-1 bg-red" transition={base} />}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
