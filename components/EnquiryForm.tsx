"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, Mail, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BASE, SLOW, slow } from "@/lib/motion";
import { sendEnquiry, type Enquiry } from "@/lib/enquiry";
import { accessories, joints, productBySlug, weldKit } from "@/lib/products";
import Link from "next/link";
import { site } from "@/lib/site";
import { Button } from "./ui";
import { useTurnstile } from "./useTurnstile";

const types = ["Price for material", "Supply and installation", "Datasheet or certificate", "Existing order", "Testing or maintenance (AMC)", "Something else", "Other work (water treatment, optical fibre, electrical, solar)"];
const empty: Enquiry = { inquiryType: "", title: "", name: "", company: "", email: "", phone: "", message: "", website: "" };
type Errors = Partial<Record<keyof Enquiry | "form", string>>;

// Checked when the visitor leaves a field, not while typing.
const rules: Partial<Record<keyof Enquiry, (s: string) => string | undefined>> = {
  inquiryType: (s) => (s ? undefined : "Choose what this is about."),
  title: (s) => (s.trim() ? undefined : "Add the product or a short subject."),
  name: (s) => (s.trim() ? undefined : "Enter your name."),
  email: (s) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? undefined : "Enter a valid email address, for example name@company.com."),
  message: (s) => (s.trim() ? undefined : "Tell us what you need."),
};
const keys = Object.keys(rules) as (keyof Enquiry)[];
const req = <span aria-hidden="true" className="ml-0.5 text-red-dark">*</span>;
const open = { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0 } };

export function EnquiryForm() {
  const [v, setV] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Enquiry, boolean>>>({});
  // done: the tick draws itself on the button, then the success message takes the form's place.
  const [state, setState] = useState<"idle" | "sending" | "done" | "sent">("idle");
  const sent = useRef<HTMLDivElement>(null);
  const turnstile = useTurnstile("contact");

  // ?product=slug, ?item=accessory-or-joint-id and ?type=datasheet fill in the first two fields; a weld joint also gets the sizes to fill in.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = productBySlug(q.get("product") ?? "");
    const item = [...accessories, ...weldKit].find((a) => a.id === q.get("item"));
    const joint = joints.find((j) => j.id === q.get("item"));
    const datasheet = q.get("type") === "datasheet";
    const name = joint ? `${joint.name}, type ${joint.code}` : item ? `${item.name}${item.note ? `, ${item.note.toLowerCase()}` : ""}` : p?.name;
    if (name || datasheet) setV((s) => ({ ...s, inquiryType: datasheet ? types[2] : types[0], title: name ?? s.title, message: joint ? "Conductor A size:\nConductor B size:\nNumber of joints:" : s.message }));
  }, []);
  useEffect(() => {
    if (state === "done") { const t = setTimeout(() => setState("sent"), (SLOW + BASE) * 1000); return () => clearTimeout(t); }
    if (state === "sent") sent.current?.focus();
  }, [state]);

  // Typing only clears an error once the field is right; it never raises one.
  const set = (k: keyof Enquiry) => (e: { target: { value: string } }) => {
    setV({ ...v, [k]: e.target.value });
    if (errors.form || (errors[k] && !rules[k]?.(e.target.value))) setErrors({ ...errors, [k]: rules[k]?.(e.target.value) && errors[k], form: undefined });
  };
  const leave = (k: keyof Enquiry) => () => { if (!rules[k]) return; setTouched({ ...touched, [k]: true }); setErrors({ ...errors, [k]: rules[k](v[k]) }); };
  const ok = (k: keyof Enquiry) => !!touched[k] && !errors[k] && !rules[k]?.(v[k]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state !== "idle") return;
    const bad: Errors = {};
    for (const k of keys) { const msg = rules[k]!(v[k]); if (msg) bad[k] = msg; }
    if (!turnstile.token()) bad.form = "Wait for the security check below to finish, then send again.";
    setErrors(bad);
    setTouched(Object.fromEntries(keys.map((k) => [k, true])));
    const first = Object.keys(bad)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    setState("sending");
    try {
      await sendEnquiry(v, turnstile.token());
      setState("done");
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "The enquiry was not sent. Try again, or call us." });
      setState("idle");
    } finally {
      turnstile.reset();
    }
  }

  if (state === "sent") return (
    <motion.div ref={sent} tabIndex={-1} role="status" className="border-t-4 border-red bg-mist p-8 outline-none" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <h2>Enquiry sent</h2>
      <p className="mt-3 max-w-[56ch] text-muted">We usually reply within one business day. A copy has been sent to {v.email}.</p>
      <Button variant="line" className="mt-6 bg-white" onClick={() => { setV(empty); setErrors({}); setTouched({}); setState("idle"); }}>Send another enquiry</Button>
    </motion.div>
  );

  const note = (k: keyof Errors) => (
    <AnimatePresence initial={false}>
      {errors[k] && <motion.p key="e" id={`e-${k}`} className="overflow-hidden text-base text-red-dark" {...open}><span className="flex gap-2 pt-1.5"><CircleAlert aria-hidden className="mt-0.5 size-5 flex-none" />{errors[k]}</span></motion.p>}
    </AnimatePresence>
  );
  const tick = (k: keyof Enquiry, at = "right-3 top-1/2 -translate-y-1/2") => (
    <AnimatePresence>{ok(k) && <motion.span key="ok" aria-hidden="true" className={`pointer-events-none absolute ${at}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><Check className="size-5 text-ink" /></motion.span>}</AnimatePresence>
  );
  const field = (k: keyof Enquiry, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1.5 block font-medium">{label}{optional ? <span className="font-normal text-muted"> (optional)</span> : req}</label>
      <div className="relative">
        <input id={`f-${k}`} name={k} aria-required={!optional || undefined} className={`field ${rules[k] ? "pr-10" : ""}`} value={v[k]} onChange={set(k)} onBlur={leave(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />
        {tick(k)}
      </div>
      {note(k)}
    </div>
  );

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <p className="text-base text-muted sm:col-span-2">Fields marked <span className="text-red-dark">*</span> are required.</p>
      <div>
        <label htmlFor="f-inquiryType" className="mb-1.5 block font-medium">What is this about?{req}</label>
        <div className="relative"><select id="f-inquiryType" name="inquiryType" aria-required className="field" value={v.inquiryType} onChange={set("inquiryType")} onBlur={leave("inquiryType")} aria-invalid={!!errors.inquiryType} aria-describedby={errors.inquiryType ? "e-inquiryType" : undefined}><option value="">Select an option</option>{types.map((t) => <option key={t}>{t}</option>)}</select>{tick("inquiryType", "right-10 top-1/2 -translate-y-1/2")}</div>
        {note("inquiryType")}
      </div>
      {field("title", "Product or subject", { autoComplete: "off" })}
      {field("name", "Name", { type: "text", autoComplete: "name", autoCapitalize: "words" })}
      {field("company", "Company", { type: "text", autoComplete: "organization", maxLength: 120 }, true)}
      {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", autoCapitalize: "off", spellCheck: false })}
      {field("phone", "Phone", { type: "tel", inputMode: "tel", autoComplete: "tel" }, true)}
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="mb-1.5 block font-medium">Items and quantities, or site details{req}</label>
        <p id="h-message" className="mb-2 text-base text-muted">For example: <span className="whitespace-nowrap">Ash-39/3</span>, 10 nos, with 20 bags of compound, delivery to Kanpur.</p>
        <div className="relative"><textarea id="f-message" name="message" aria-required rows={6} className="field pr-10" value={v.message} onChange={set("message")} onBlur={leave("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "h-message e-message" : "h-message"} />{tick("message", "right-3 top-3")}</div>
        {note("message")}
      </div>
      {/* Honeypot: hidden from people, bots fill it and the API drops the request. */}
      <input type="text" name="website" value={v.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
      <div className="sm:col-span-2">{turnstile.widget}</div>
      <div className="sm:col-span-2"><p className="mb-4 text-base text-muted">We use these details only to reply to your enquiry. <Link className="link" href="/privacy-policy">Read our privacy policy</Link>.</p><Button type="submit" className="w-full sm:w-auto" loading={state === "sending"}>{state === "done" ? <><svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><motion.path d="M4.5 12.5l5 5 10-11" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={slow} /></svg>Sent</> : <><Send aria-hidden />{state === "sending" ? "Sending" : "Send enquiry"}</>}</Button>{note("form")}
        <p className="mt-4 text-base text-muted"><Mail aria-hidden className="mr-2 inline size-5 align-text-bottom" />Or attach your BOQ to an email: <a className="link whitespace-nowrap" href={`mailto:${site.email}`}>{site.email}</a></p></div>
    </form>
  );
}
