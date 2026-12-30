"use client";

import { ArrowLeft, ArrowRight, ChevronRight, MessageCircleQuestion, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Answer, HelpLink, Topic } from "@/lib/help-answers";

type Help = typeof import("@/lib/help-answers");
type Line =
  | { id: number; from: "you"; text: string }
  | { id: number; from: "us"; text: string; links?: HelpLink[]; pick?: Answer[]; question?: string };

const FORM = "/talk-to-our-engineers";
/** Any button on the site can open the box: window.dispatchEvent(new Event(OPEN_HELP)) */
export const OPEN_HELP = "open-help";
/** The form reads this once, puts it in "Site details" and removes it. */
export const HELP_QUESTION = "help-question";

const row = "flex w-full items-center justify-between gap-3 border-t border-line py-3 text-left text-[0.95rem] font-medium leading-snug hover:text-red";

export function HelpBox() {
  const [open, setOpen] = useState(false);
  const [help, setHelp] = useState<Help | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [text, setText] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const last = useRef<HTMLDivElement>(null);
  const next = useRef(1);

  const show = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    import("@/lib/help-answers").then(setHelp);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    // The floating button is removed while the box is open, so wait until it is back.
    requestAnimationFrame(() => (opener.current?.isConnected && opener.current !== document.body ? opener.current : button.current)?.focus());
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_HELP, show);
    return () => window.removeEventListener(OPEN_HELP, show);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("keydown", key);
    // On a phone the keyboard would cover the topics, so only move focus into the panel.
    if (help) (matchMedia("(min-width: 1024px)").matches ? input.current : panel.current)?.focus();
    return () => document.removeEventListener("keydown", key);
  }, [open, help, hide]);

  useEffect(() => {
    if (lines.length) last.current?.scrollIntoView({ block: "start" });
  }, [lines]);

  const add = (question: string, reply: Omit<Extract<Line, { from: "us" }>, "id" | "from">) =>
    setLines((l) => [...l, { id: next.current++, from: "you", text: question }, { id: next.current++, from: "us", ...reply }]);

  const answer = (a: Answer, asked = a.q) => add(asked, { text: a.a, links: a.links });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = text.trim();
    if (!help || !q) return;
    setText("");
    const r = help.ask(q);
    if (r.kind === "answer") answer(r.answer, q);
    else if (r.kind === "several") add(q, { text: help.helpText.several, pick: r.answers, question: q });
    else if (r.kind === "none") add(q, { text: help.helpText.none, question: q, links: [{ label: "Send this question", href: FORM }, { label: "Call now", href: "tel:+919868525835" }] });
    else add(q, { text: help.helpText[r.kind] });
  }

  function follow(href: string, question?: string) {
    if (question && href === FORM) {
      try { sessionStorage.setItem(HELP_QUESTION, question); } catch { /* storage can be blocked */ }
    }
    if (!href.startsWith("tel:") && !matchMedia("(min-width: 1024px)").matches) setOpen(false);
  }

  return (
    <div className="print:hidden">
      {!open && (
        <button ref={button} type="button" onClick={show} className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 bg-storm px-5 py-3.5 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(32,35,44,.55)] hover:bg-ink lg:flex">
          <MessageCircleQuestion aria-hidden className="size-5" />Quick answers
        </button>
      )}

      {open && <div aria-hidden onClick={hide} className="fixed inset-0 z-[60] bg-ink/50 lg:hidden" />}
      {open && (
        <div ref={panel} tabIndex={-1} role="dialog" aria-label="Quick answers" className="help-in fixed inset-x-0 bottom-0 z-[60] flex h-[min(38rem,86dvh)] flex-col bg-white shadow-[0_24px_70px_-20px_rgba(32,35,44,.5)] outline-none lg:inset-x-auto lg:bottom-6 lg:right-6 lg:w-[25rem] lg:border lg:border-line">
          <div className="flex items-start justify-between gap-4 bg-storm px-5 py-4 text-white">
            <div>
              <p className="font-display text-xl font-semibold leading-tight">Quick answers</p>
              <p className="mt-1 text-sm text-white/75">Ready answers, not a live chat</p>
            </div>
            <button type="button" onClick={hide} aria-label="Close quick answers" className="-mr-2 -mt-1 grid size-11 place-items-center hover:bg-white/10"><X aria-hidden className="size-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
            <div role="log" aria-live="polite" className="space-y-4">
              {lines.map((l, i) => l.from === "you" ? (
                <div key={l.id} ref={i === lines.length - 2 ? last : undefined} className="ml-auto w-fit max-w-[85%] scroll-mt-1 bg-mist px-4 py-2.5 font-medium">{l.text}</div>
              ) : (
                <div key={l.id} className="border-l-2 border-red pl-4">
                  <p className="text-[0.975rem] leading-relaxed">{l.text}</p>
                  {l.pick && <div className="mt-2 border-b border-line">{l.pick.map((a) => <button key={a.id} type="button" onClick={() => answer(a)} className={row}>{a.q}<ChevronRight aria-hidden className="size-4 shrink-0" /></button>)}</div>}
                  {(l.links || l.pick) && (
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
                      {(l.links ?? [{ label: "None of these, ask an engineer", href: FORM }]).map((x) => x.href.startsWith("tel:")
                        ? <a key={x.label} href={x.href} className="link">{x.label}</a>
                        : <Link key={x.label} href={x.href} onClick={() => follow(x.href, l.question)} className="link">{x.label}</Link>)}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {help && (
              <div className={lines.length ? "mt-7" : ""}>
                {topic ? (
                  <>
                    <button type="button" onClick={() => setTopic(null)} className="-ml-1 flex items-center gap-2 py-2 text-[0.95rem] text-muted hover:text-ink"><ArrowLeft aria-hidden className="size-4" />All topics</button>
                    <p className="mb-2 font-display text-lg font-semibold">{help.topics.find((t) => t.id === topic)?.label}</p>
                    <div className="border-b border-line">{help.answers.filter((a) => a.topic === topic && !a.hidden).map((a) => <button key={a.id} type="button" onClick={() => answer(a)} className={row}>{a.q}<ChevronRight aria-hidden className="size-4 shrink-0" /></button>)}</div>
                  </>
                ) : (
                  <>
                    <p className="mb-3 text-[0.95rem] text-muted">{lines.length ? "More topics" : "Pick a topic, or type your question below."}</p>
                    <div className="border-b border-line">{help.topics.map((t) => <button key={t.id} type="button" onClick={() => setTopic(t.id)} className={row}>{t.label}<ChevronRight aria-hidden className="size-4 shrink-0" /></button>)}</div>
                  </>
                )}
              </div>
            )}
          </div>

          <form onSubmit={submit} className="flex border-t border-line pb-[env(safe-area-inset-bottom)]">
            <label htmlFor="help-question" className="sr-only">Type your question</label>
            <input ref={input} id="help-question" value={text} onChange={(e) => setText(e.target.value)} maxLength={160} autoComplete="off" enterKeyHint="send" placeholder="Example: how many pits do I need?" className="min-w-0 flex-1 bg-white px-5 py-4 text-base outline-none placeholder:text-muted focus-visible:shadow-[inset_0_2px_0_var(--color-red)]" />
            <button type="submit" aria-label="Get the answer" className="grid w-14 place-items-center bg-red text-white hover:bg-ink"><ArrowRight aria-hidden className="size-5" /></button>
          </form>
        </div>
      )}
    </div>
  );
}
