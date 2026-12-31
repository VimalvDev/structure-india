"use client";

import { useEffect, useRef } from "react";

type Api = { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void };
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Cloudflare Turnstile inside the chat summary. Replace the body with the site's own Turnstile component if there is one. */
export function ChatVerify({ onToken }: { onToken: (token: string) => void }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let id = "", gone = false;
    const api = () => (window as unknown as { turnstile?: Api }).turnstile;
    const draw = () => {
      if (gone || !el.current || !api() || id) return;
      id = api()!.render(el.current, { sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY, action: "chat", size: el.current.offsetWidth < 300 ? "compact" : "flexible", appearance: "interaction-only", callback: onToken, "expired-callback": () => onToken(""), "error-callback": () => onToken("") });
    };
    if (!document.querySelector('script[src*="turnstile/v0/api.js"]')) document.head.append(Object.assign(document.createElement("script"), { src: SRC, async: true }));
    const wait = setInterval(() => { if (api()) { clearInterval(wait); draw(); } }, 100);
    return () => { gone = true; clearInterval(wait); if (id) api()?.remove(id); };
  }, [onToken]);
  return <div ref={el} className="mt-3 w-full empty:mt-0" />;
}
