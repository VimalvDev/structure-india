"use client"

import * as React from "react"
import Script from "next/script"

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: { sitekey: string; action: string }) => string
      getResponse: (id: string) => string | undefined
      reset: (id: string) => void
      remove: (id: string) => void
    }
  }
}

/**
 * Renders a Turnstile widget explicitly. Implicit mode only scans the page once, so the widget
 * would vanish when a form remounts (send another, reopened modal, client navigation).
 * `action` must match what the API route passes to verifyTurnstileToken.
 */
export function useTurnstile(action: string) {
  const el = React.useRef<HTMLDivElement | null>(null)
  const id = React.useRef<string | undefined>(undefined)

  const render = React.useCallback(() => {
    if (!el.current || !window.turnstile || id.current) return
    id.current = window.turnstile.render(el.current, {
      sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!,
      action,
    })
  }, [action])

  const ref = React.useCallback((node: HTMLDivElement | null) => {
    el.current = node
    render()
    return () => {
      if (id.current) window.turnstile?.remove(id.current)
      id.current = undefined
      el.current = null
    }
  }, [render])

  return {
    widget: (
      <>
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={render} />
        <div ref={ref} />
      </>
    ),
    token: () => (id.current && window.turnstile?.getResponse(id.current)) || "",
    // Tokens are single-use: reset after every request so a retry gets a fresh one.
    reset: () => id.current && window.turnstile?.reset(id.current),
  }
}
