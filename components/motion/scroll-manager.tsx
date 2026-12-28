"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

/**
 * Every load and route change opens at the top, or at its #hash. Browser restoration is off: it re-applied a
 * slightly shifted offset on each reload. The cost is that Back also opens the previous page at the top.
 */
export default function ScrollManager() {
  const pathname = usePathname()

  React.useLayoutEffect(() => {
    window.history.scrollRestoration = "manual"
    const { hash } = window.location
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" })
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname])

  return null
}
