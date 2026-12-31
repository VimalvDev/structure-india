"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, ChevronRight, LoaderCircle, MessageCircle, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ASK_NAME_FIRST, chat, check, codes, type FieldKey, type FlowId, flows, labels, menuChips, placeholders, productCards, nameStep, type Step } from "@/lib/chat-flow";
import type { Answer, HelpLink } from "@/lib/help-answers";
import { ChatVerify } from "./ChatVerify";

type Help = typeof import("@/lib/help-answers");
type Data = Partial<Record<FieldKey, string>>;
type Kind = "text" | "products" | "card" | "summary";
type Msg = { id: number; me: boolean; at: number; kind: Kind; text: string; links?: HelpLink[]; field?: Step; done?: boolean };
type Reply = Partial<Omit<Msg, "id" | "me" | "at">> & { text: string };
type Flow = { id: FlowId; step: number; data: Data; askName: boolean };
type Saved = { msgs: Msg[]; chips: string[]; name: string; flow: Flow | null; question: string };

/** Any button on the site can open the chat: window.dispatchEvent(new Event(OPEN_HELP)) */
export const OPEN_HELP = "open-help";
const AVATAR = "/icon.svg";
const STORE = "ash-chat";
const TEASER = "ash-chat-teaser";
const time = (t: number) => new Date(t).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
const wide = () => matchMedia("(min-width: 1024px)").matches;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const pop = { type: "spring", stiffness: 420, damping: 32, mass: 0.7 } as const;

/** The steps of a request. The name is asked just before the phone number if we do not have it yet. */
const stepsOf = (f: Flow) => flows[f.id].steps.flatMap((s) => (s.key === "phone" && f.askName ? [nameStep, s] : [s]));

export function HelpBox() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [chips, setChips] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const [name, setName] = useState("");
  const [flow, setFlow] = useState<Flow | null>(null);
  const [text, setText] = useState("");
  const [below, setBelow] = useState(false);
  const [sending, setSending] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [question, setQuestion] = useState("");

  const help = useRef<Help | null>(null);
  const ids = useRef(1);
  const run = useRef(0);
  const started = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const seen = useRef({ top: 0, height: 0 });
  const busy = useRef(false);
  const queued = useRef(false);
  const sendNow = useRef<() => void>(undefined);

  // ------------------------------------------------------------ talking

  /** Shows the typing dots, then each reply, then the reply buttons. */
  const say = useCallback(async (replies: Reply[], next: string[] = []) => {
    const mine = ++run.current;
    busy.current = true;
    setChips([]);
    for (const r of replies) {
      setTyping(true);
      await new Promise((ok) => setTimeout(ok, calm() ? 150 : Math.min(1500, 520 + r.text.length * 9)));
      if (run.current !== mine) return;
      setTyping(false);
      setMsgs((m) => [...m, { kind: "text", ...r, id: ids.current++, me: false, at: Date.now() }]);
      if (!stick.current) setBelow(true);
      await new Promise((ok) => setTimeout(ok, calm() ? 0 : 220));
      if (run.current !== mine) return;
    }
    busy.current = false;
    setChips(next);
    // Keep the keyboard in the chat, so the visitor can type and press Enter without clicking.
    if (wide() && document.activeElement === document.body && !["card", "summary"].includes(replies[replies.length - 1]?.kind ?? "")) box.current?.focus({ preventScroll: true });
    // Enter was pressed while the assistant was typing: send that message now.
    if (queued.current) { queued.current = false; setWaiting(false); setTimeout(() => sendNow.current?.(), 50); }
  }, []);

  const mine = (t: string) => {
    stick.current = true;
    setMsgs((m) => [...m.map((x) => (x.kind === "card" || x.kind === "summary" ? { ...x, done: true } : x)), { id: ids.current++, me: true, at: Date.now(), kind: "text", text: t }]);
  };

  const menu = (lead: string) => say([{ text: lead }], [...menuChips]);

  const begin = useCallback(() => {
    const h = new Date().getHours();
    const hi = h < 12 ? "Good morning." : h < 17 ? "Good afternoon." : "Good evening.";
    const first: Reply[] = [{ text: `${hi} ${chat.welcome}` }];
    if (ASK_NAME_FIRST) say([...first, { text: chat.askName, kind: "card", field: { key: "name", say: chat.askName, optional: true } }]);
    else say([...first, { text: chat.menu }], [...menuChips]);
  }, [say]);

  const step = (f: Flow, lead: Reply[] = []) => {
    const next = stepsOf(f)[f.step];
    if (!next) {
      setFlow(f);
      return say([...lead, { text: chat.summary, kind: "summary" }]);
    }
    setFlow(f);
    if (next.options) return say([...lead, { text: next.say }], next.options);
    return say([...lead, { text: next.say, kind: "card", field: next }]);
  };

  const startFlow = (id: FlowId, data: Data = {}) => step({ id, step: 0, data, askName: !name }, [{ text: flows[id].open }]);

  /** A value given for the current step, from a card or a button. */
  const give = (key: FieldKey, value: string) => {
    mine(value || "Skip");
    if (key === "name") setName(value);
    if (key === "name" && !flow) {
      const first = value.split(" ")[0];
      return menu(value ? chat.menuNamed(first) : chat.menu);
    }
    if (!flow) return;
    return step({ ...flow, step: flow.step + 1, data: { ...flow.data, [key]: value } });
  };

  // ------------------------------------------------------------ answers

  const ready = async () => (help.current ??= await import("@/lib/help-answers"));

  const showAnswer = (h: Help, a: Answer) => {
    const same = h.answers.filter((x) => x.topic === a.topic && x.id !== a.id && !x.hidden);
    const at = h.answers.indexOf(a);
    const more = [...same.filter((x) => h.answers.indexOf(x) > at), ...same].slice(0, 2);
    say([{ text: a.a, links: a.links?.filter((l) => l.href !== "/contact" && l.href !== "/talk-to-our-engineers") }], [...new Set([...more.map((x) => x.q), "Get a price", "Talk to an engineer"])]);
  };

  const answerText = async (q: string) => {
    const h = await ready();
    const exact = h.answers.find((a) => a.q === q);
    if (exact) return showAnswer(h, exact);
    const topic = h.topics.find((t) => t.label === q);
    if (topic) return say([{ text: chat.topicOpen(topic.label) }], [...h.answers.filter((a) => a.topic === topic.id && !a.hidden).map((a) => a.q), "Other topics"]);
    const r = h.ask(q);
    if (r.kind === "answer") return showAnswer(h, r.answer);
    if (r.kind === "several") return say([{ text: chat.several }], [...r.answers.map((a) => a.q), "None of these"]);
    if (r.kind === "hello" || r.kind === "thanks") return say([{ text: chat[r.kind] }], [...menuChips]);
    return noAnswer();
  };

  const askTopics = async () => { const h = await ready(); say([{ text: chat.topics }], h.topics.map((t) => t.label)); };
  const noAnswer = () => say([{ text: chat.none }], ["Yes, send it", "Call now", "Ask something else"]);
  const actions: Record<string, () => void> = {
    "Get a price": () => startFlow("price"),
    "Talk to an engineer": () => startFlow("engineer"),
    "Existing order": () => startFlow("order"),
    "Yes, send it": () => startFlow("question", { details: question }),
    "Our products": () => say([{ text: chat.products, kind: "products" }], ["Get a price", "Ask a question"]),
    "Ask a question": askTopics,
    "Other topics": askTopics,
    "Ask something else": askTopics,
    "None of these": noAnswer,
    "Call now": () => say([{ text: chat.call, links: [{ label: "Call +91 98685 25835", href: "tel:+919868525835" }] }], ["Ask something else"]),
  };

  const pick = (label: string) => {
    const current = flow && stepsOf(flow)[flow.step];
    if (current?.options?.includes(label)) return give(current.key, label);
    mine(label);
    setFlow(null);
    if (actions[label]) actions[label]();
    else answerText(label);
  };

  const send = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = text.trim();
    if (!q || sending) return;
    if (busy.current) { queued.current = true; setWaiting(true); return; }
    const last = msgs[msgs.length - 1];
    const field = last?.kind === "card" && !last.done ? last.field : undefined;
    const h = await ready();
    const looksLikeQuestion = q.includes("?") || (field?.key === "name" && !flow && (h.ask(q).kind !== "none" || q.split(" ").length > 4));
    // While a detail is being asked, the text box can be used for it too.
    if (field && !looksLikeQuestion) {
      const c = check(field.key, q);
      if ("value" in c) { setText(""); return give(field.key, c.value); }
      if (field.key !== "details") { setText(""); mine(q); return say([{ text: c.error }, { text: field.say, kind: "card", field }]); }
    }
    setText("");
    mine(q);
    setFlow(null);
    setQuestion(q);
    answerText(q);
  };

  useEffect(() => { sendNow.current = send; });

  const cancel = () => { mine("Cancel"); setFlow(null); menu(chat.cancelled); };

  const submit = async (token: string) => {
    if (!flow) return;
    const f = flows[flow.id], d = flow.data;
    setSending(true);
    const lines = [d.topic && `Help with: ${d.topic}`, d.details, d.city && `City: ${d.city}`, d.time && `Best time to call: ${d.time}`].filter(Boolean);
    let ok = false;
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "chat", inquiryType: f.inquiryType, title: `Chat: ${f.label}`, name: name || d.name || "Website visitor", company: "", email: d.email ?? "", phone: d.phone ?? "", message: lines.join("\n"), website: "", turnstileToken: token }),
      });
      ok = res.ok;
    } catch { /* shown below */ }
    setSending(false);
    if (!ok) {
      setMsgs((m) => m.filter((x) => x.kind !== "summary"));
      return say([{ text: chat.failed, kind: "summary" }], ["Call now"]);
    }
    // Keep a plain record of what was sent.
    setMsgs((m) => m.map((x) => (x.kind === "summary" ? { ...x, kind: "text", text: [f.label, ...lines, d.phone, d.email].filter(Boolean).join("\n") } : x)));
    setFlow(null);
    say([{ text: chat.sent((name || d.name || "").split(" ")[0], d.phone ?? "") }], ["Ask a question", "Our products"]);
  };

  // ------------------------------------------------------------ opening, closing, remembering

  const show = useCallback(() => {
    setOpen(true);
    setTeaser(false);
    try { sessionStorage.setItem(TEASER, "1"); } catch { /* storage can be blocked */ }
    ready();
    if (started.current) return;
    started.current = true;
    try {
      const s = JSON.parse(sessionStorage.getItem(STORE) ?? "null") as Saved | null;
      if (s?.msgs.length) {
        ids.current = Math.max(...s.msgs.map((m) => m.id)) + 1;
        setMsgs(s.msgs); setName(s.name); setFlow(s.flow); setQuestion(s.question);
        const last = s.msgs[s.msgs.length - 1];
        // Closed in the middle of a reply: go back to the menu instead of leaving the visitor waiting.
        if (s.chips.length || ((last.kind === "card" || last.kind === "summary") && !last.done)) setChips(s.chips);
        else { setFlow(null); setChips([...menuChips]); }
        return;
      }
    } catch { /* start fresh */ }
    begin();
  }, [begin]);

  const hide = useCallback(() => { setOpen(false); requestAnimationFrame(() => launcher.current?.focus()); }, []);

  const restart = () => {
    run.current++;
    queued.current = false; setWaiting(false);
    setMsgs([]); setChips([]); setFlow(null); setName(""); setText(""); setTyping(false);
    begin();
  };

  useEffect(() => {
    window.addEventListener(OPEN_HELP, show);
    let t: ReturnType<typeof setTimeout> | undefined;
    const invite = () => { if (window.scrollY > 500) { window.removeEventListener("scroll", invite); setTeaser(true); } };
    try { if (!sessionStorage.getItem(TEASER)) t = setTimeout(() => { window.addEventListener("scroll", invite, { passive: true }); invite(); }, 9000); } catch { /* no teaser */ }
    return () => { window.removeEventListener(OPEN_HELP, show); clearTimeout(t); window.removeEventListener("scroll", invite); };
  }, [show]);

  useEffect(() => {
    if (!msgs.length) return;
    try { sessionStorage.setItem(STORE, JSON.stringify({ msgs: msgs.slice(-60), chips, name, flow, question } satisfies Saved)); } catch { /* not remembered */ }
  }, [msgs, chips, name, flow, question]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("keydown", key);
    panel.current?.focus();
    return () => document.removeEventListener("keydown", key);
  }, [open, hide]);

  // Keep the newest message in view, unless the visitor has scrolled up to read.
  const toEnd = useCallback((smooth = true) => list.current?.scrollTo({ top: list.current.scrollHeight, behavior: smooth && !calm() ? "smooth" : "auto" }), []);
  useEffect(() => {
    if (!open) return;
    const f = requestAnimationFrame(() => stick.current && toEnd());
    return () => cancelAnimationFrame(f);
  }, [open, msgs, typing, chips, toEnd]);

  // Cards, errors and pictures change the height after a message is shown.
  useEffect(() => {
    if (!open || !inner.current) return;
    const watch = new ResizeObserver(() => stick.current && toEnd());
    watch.observe(inner.current);
    return () => watch.disconnect();
  }, [open, toEnd]);

  const onScroll = () => {
    const l = list.current;
    if (!l) return;
    const up = l.scrollTop < seen.current.top - 2 && l.scrollHeight === seen.current.height;
    seen.current = { top: l.scrollTop, height: l.scrollHeight };
    if (l.scrollHeight - l.scrollTop - l.clientHeight < 40) { stick.current = true; setBelow(false); }
    else if (up) stick.current = false;
  };

  useEffect(() => {
    if (!box.current) return;
    box.current.style.height = "auto";
    box.current.style.height = `${Math.min(box.current.scrollHeight, 112)}px`;
  }, [text]);

  const last = msgs[msgs.length - 1];
  const waitingCard = last?.kind === "card" && !last.done ? last.field : undefined;
  const listChips = chips.some((c) => c.length > 26);

  return (
    <div className="print:hidden">
      <AnimatePresence>
        {!open && (
          <motion.div key="launcher" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={pop} className="fixed bottom-6 right-6 z-40 hidden items-end gap-3 lg:flex">
            <AnimatePresence>
              {teaser && (
                <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={pop} className="mb-1.5 flex items-center rounded-2xl rounded-br-[4px] border border-line bg-white shadow-[0_12px_32px_-12px_rgba(32,35,44,.4)]">
                  <button type="button" onClick={show} className="py-3 pl-4 text-[0.95rem] font-medium hover:text-red">{chat.teaser}</button>
                  <button type="button" onClick={() => { setTeaser(false); try { sessionStorage.setItem(TEASER, "1"); } catch { /* fine */ } }} aria-label="Dismiss" className="grid size-11 place-items-center text-muted hover:text-ink"><X aria-hidden className="size-4" /></button>
                </motion.div>
              )}
            </AnimatePresence>
            <button ref={launcher} type="button" onClick={show} aria-label="Open the chat" className="grid size-15 shrink-0 place-items-center rounded-full bg-red text-white shadow-[0_12px_30px_-8px_rgba(173,22,28,.6)] transition-transform hover:scale-105 active:scale-95">
              <MessageCircle aria-hidden className="size-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && <motion.div key="shade" aria-hidden onClick={hide} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-ink/50 lg:hidden" />}
        {open && (
          <motion.div key="panel" ref={panel} tabIndex={-1} role="dialog" aria-label={chat.name} initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.97 }} transition={pop}
            className="fixed inset-x-0 bottom-0 z-50 flex h-[88dvh] origin-bottom-right flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_28px_80px_-20px_rgba(32,35,44,.55)] outline-none lg:inset-x-auto lg:bottom-6 lg:right-6 lg:h-[min(42rem,calc(100dvh-3rem))] lg:w-[25.5rem] lg:rounded-2xl">
            <div className="flex items-center gap-3 bg-storm py-3 pl-4 pr-2 text-white">
              <span className="relative shrink-0"><Avatar size={42} /><span aria-hidden className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-storm bg-[#3fbf6f]" /></span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold leading-tight">{chat.name}</p>
                <p className="mt-0.5 text-sm leading-tight text-white/75">{chat.status}</p>
              </div>
              <button type="button" onClick={restart} aria-label="Start again" title="Start again" className="grid size-11 place-items-center rounded-full hover:bg-white/10"><RotateCcw aria-hidden className="size-[1.1rem]" /></button>
              <button type="button" onClick={hide} aria-label="Close the chat" className="grid size-11 place-items-center rounded-full hover:bg-white/10"><X aria-hidden className="size-5" /></button>
            </div>

            <div className="relative min-h-0 flex-1">
              <div ref={list} onScroll={onScroll} className="flex h-full flex-col overflow-y-auto overscroll-contain px-4">
                <div ref={inner} className="mt-auto pb-4 pt-5">
                <div role="log" aria-live="polite">
                  {msgs.map((m, i) => (
                    <Row key={m.id} m={m} first={msgs[i - 1]?.me !== m.me} endOfGroup={msgs[i + 1] ? msgs[i + 1].me !== m.me : !typing} me={name.split(" ")[0] || "You"}>
                      {m.kind === "products" && <Products onGo={() => !wide() && setOpen(false)} />}
                      {m.kind === "card" && m.field && !m.done && <Card key={m.id} field={m.field} onGive={(v) => give(m.field!.key, v)} onCancel={flow ? cancel : undefined} />}
                      {m.kind === "summary" && flow && !m.done && <Summary data={{ ...flow.data, name: name || flow.data.name }} sending={sending} onSend={submit} onCancel={cancel} />}
                      {!!m.links?.length && (
                        <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.95rem]">
                          {m.links.map((l) => l.href.startsWith("tel:") ? <a key={l.label} href={l.href} className="link">{l.label}</a> : <Link key={l.label} href={l.href} onClick={() => !wide() && setOpen(false)} className="link">{l.label}</Link>)}
                        </div>
                      )}
                    </Row>
                  ))}
                  <AnimatePresence>{typing && <Dots key="dots" named={!last || last.me} />}</AnimatePresence>
                </div>

                {!!chips.length && (
                  <div className={`mt-4 flex gap-2 ${listChips ? "flex-col items-end" : "flex-wrap justify-end"}`}>
                    {chips.map((c, i) => (
                      <motion.button key={c} type="button" onClick={() => pick(c)} initial={{ opacity: 0, y: 8, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ ...pop, delay: i * 0.05 }}
                        className="max-w-[88%] rounded-[1.25rem] border border-[#b9bec8] bg-white px-4 py-2.5 text-left text-[0.95rem] font-medium leading-snug hover:border-red hover:text-red active:bg-mist">{c}</motion.button>
                    ))}
                  </div>
                )}
                </div>
              </div>

              <AnimatePresence>
                {below && (
                  <motion.button type="button" onClick={() => { stick.current = true; setBelow(false); toEnd(); }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg">
                    <ArrowDown aria-hidden className="size-4" />New message
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <form onSubmit={send} className="flex items-end gap-2 border-t border-line bg-white px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3">
              <label htmlFor="chat-text" className="sr-only">Type your message</label>
              <textarea ref={box} id="chat-text" rows={1} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} enterKeyHint="send"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
                placeholder={waitingCard && waitingCard.key !== "name" ? "Or ask something else" : "Type your question"} className="min-h-11 flex-1 resize-none rounded-[1.4rem] bg-mist px-4 py-2.5 text-base leading-6 outline-none placeholder:text-muted focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink)]" />
              <button type="submit" disabled={!text.trim() || sending} aria-label="Send" className="grid size-11 shrink-0 place-items-center rounded-full bg-red text-white transition disabled:bg-line disabled:text-muted">{waiting ? <LoaderCircle aria-hidden className="size-5 animate-spin" /> : <ArrowUp aria-hidden className="size-5" />}</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Avatar({ size }: { size: number }) {
  return <Image src={AVATAR} alt="" width={size} height={size} unoptimized className="rounded-full bg-white object-contain" style={{ width: size, height: size }} />;
}

function Row({ m, first, endOfGroup, me, children }: { m: Msg; first: boolean; endOfGroup: boolean; me: string; children: React.ReactNode }) {
  const large = m.kind !== "text" && !m.done;
  return (
    <motion.div initial={{ opacity: 0, y: 14, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={pop} style={{ transformOrigin: m.me ? "100% 100%" : "0% 100%" }} className={`${first ? "mt-5 first:mt-0" : "mt-1.5"} flex ${m.me ? "justify-end" : "gap-2"}`}>
      {!m.me && <span className="w-7 shrink-0 self-end">{endOfGroup && <Avatar size={28} />}</span>}
      <div className={`min-w-0 ${large ? "w-[calc(100%-2.25rem)]" : "max-w-[82%]"}`}>
        {first && <p className={`mb-1 text-[0.8rem] text-muted ${m.me ? "text-right" : ""}`}>{m.me ? me : chat.name}</p>}
        <div className={`rounded-2xl px-4 py-2.5 text-[0.975rem] leading-relaxed ${m.me ? "rounded-br-[4px] bg-storm text-white" : "rounded-bl-[4px] bg-mist"}`}>
          <p className="whitespace-pre-wrap break-words">{m.text}</p>
          {children}
          <p className={`mt-0.5 text-right text-[0.72rem] ${m.me ? "text-white/70" : "text-muted"}`}><time dateTime={new Date(m.at).toISOString()}>{time(m.at)}</time></p>
        </div>
      </div>
    </motion.div>
  );
}

function Dots({ named }: { named: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.08 } }} className={`flex gap-2 ${named ? "mt-5" : "mt-1.5"}`}>
      <span className="self-end"><Avatar size={28} /></span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-[4px] bg-mist px-4 py-4">
        <span className="sr-only">Typing</span>
        {[0, 1, 2].map((i) => <motion.span key={i} aria-hidden className="size-2 rounded-full bg-muted" animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }} />)}
      </div>
    </motion.div>
  );
}

function Card({ field, onGive, onCancel }: { field: Step; onGive: (v: string) => void; onCancel?: () => void }) {
  const [v, setV] = useState("");
  const [code, setCode] = useState("+91");
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  useEffect(() => { if (wide()) ref.current?.focus({ preventScroll: true }); }, []);
  // The shake remounts the input (key={tries}), so focus the new one after an error.
  useEffect(() => { if (tries) ref.current?.focus(); }, [tries]);
  const go = (e?: React.FormEvent) => {
    e?.preventDefault();
    const c = check(field.key, v, code);
    if ("value" in c) return onGive(c.value);
    setError(c.error); setTries((t) => t + 1);
  };
  const input = {
    id: `chat-${field.key}`, value: v, placeholder: field.example ?? placeholders[field.key], "aria-invalid": !!error, "aria-describedby": error ? "chat-error" : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setV(e.target.value); setError(""); },
    className: "w-full min-w-0 bg-transparent px-3.5 py-2.5 text-base outline-none placeholder:text-[#7b8290]",
  };
  return (
    <form onSubmit={go} noValidate className="mt-2.5">
      <motion.div key={tries} animate={tries ? { x: [0, -7, 6, -4, 2, 0] } : undefined} transition={{ duration: 0.35 }} className={`flex rounded-xl border bg-white focus-within:border-ink ${error ? "border-red" : "border-[#c4c9d2]"}`}>
        <label htmlFor={input.id} className="sr-only">{labels[field.key]}</label>
        {field.key === "phone" && (
          <select value={code} onChange={(e) => setCode(e.target.value)} aria-label="Country code" className="shrink-0 rounded-l-xl border-r border-line bg-transparent py-2.5 pl-3 pr-1 text-base outline-none focus-visible:bg-mist">
            {codes.map(([c, n]) => <option key={c} value={c} aria-label={`${n} ${c}`}>{c}</option>)}
          </select>
        )}
        {field.key === "details"
          ? <textarea ref={ref} {...input} rows={3} maxLength={1000} enterKeyHint="send" onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); go(); } }} />
          : <input ref={ref} {...input} type={field.key === "phone" ? "tel" : field.key === "email" ? "email" : "text"} inputMode={field.key === "phone" ? "tel" : undefined} autoComplete={{ name: "name", phone: "tel-national", email: "email", city: "address-level2" }[field.key as string]} maxLength={100} enterKeyHint="next" />}
      </motion.div>
      {field.key === "details" && !error && <p className="mt-1.5 hidden text-[0.8rem] text-muted lg:block">Enter to send, Shift + Enter for a new line</p>}
      {error && <p id="chat-error" role="alert" className="mt-1.5 text-sm font-medium text-red-dark">{error}</p>}
      <div className="mt-1.5 flex items-center justify-between text-[0.95rem]">
        <span className="flex gap-4">
          {field.optional && <button type="button" onClick={() => onGive("")} className="py-1.5 text-muted hover:text-ink">Skip</button>}
          {onCancel && <button type="button" onClick={onCancel} className="py-1.5 text-muted hover:text-ink">Cancel</button>}
        </span>
        <button type="submit" className="-mr-1 flex items-center gap-1 px-1 py-1.5 font-semibold text-red-dark hover:text-ink">Submit<ChevronRight aria-hidden className="size-4" /></button>
      </div>
    </form>
  );
}

function Summary({ data, sending, onSend, onCancel }: { data: Data; sending: boolean; onSend: (token: string) => void; onCancel: () => void }) {
  const [token, setToken] = useState("");
  const rows = (["name", "topic", "details", "city", "phone", "email", "time"] as FieldKey[]).filter((k) => data[k]);
  return (
    <div className="-mx-2 mt-2.5 rounded-xl border border-[#c4c9d2] bg-white p-3.5">
      <dl className="space-y-1.5">{rows.map((k) => <div key={k} className="grid grid-cols-[5.25rem_minmax(0,1fr)] gap-2 text-[0.925rem] leading-snug"><dt className="text-muted">{labels[k]}</dt><dd className="whitespace-pre-line break-words font-medium">{data[k]}</dd></div>)}</dl>
      <div className="-mx-3 flex justify-center"><ChatVerify onToken={setToken} /></div>
      <div className="mt-3.5 flex items-center gap-4">
        <button type="button" disabled={!token || sending} onClick={() => onSend(token)} className="min-w-28 rounded-lg bg-red px-5 py-2.5 font-semibold text-white hover:bg-ink disabled:bg-line disabled:text-muted">{sending ? "Sending" : "Send"}</button>
        <button type="button" disabled={sending} onClick={onCancel} className="py-2 text-[0.95rem] text-muted hover:text-ink">Cancel</button>
      </div>
      <p className="mt-2.5 text-[0.8rem] text-muted">{chat.privacy} <Link href="/privacy-policy" className="underline underline-offset-2">Privacy policy</Link></p>
    </div>
  );
}

function Products({ onGo }: { onGo: () => void }) {
  return (
    <div className="-mx-1 mt-2.5 flex snap-x gap-2.5 overflow-x-auto pb-2">
      {productCards.map((p) => (
        <Link key={p.href} href={p.href} onClick={onGo} className="w-36 shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-white hover:border-ink">
          <span className="block bg-steel"><Image src={`/img/products/${p.img}.webp`} alt="" width={288} height={288} sizes="144px" className="aspect-square w-full object-contain p-1.5" /></span>
          <span className="block px-3 py-2.5"><span className="block font-display text-[0.925rem] font-semibold leading-tight">{p.name}</span><span className="mt-1 block text-[0.8rem] leading-snug text-muted">{p.note}</span></span>
        </Link>
      ))}
    </div>
  );
}
