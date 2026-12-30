"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { fileProblem, sendForm } from "@/lib/enquiry";
import { BASE, SLOW, slow } from "@/lib/motion";
import { engineerForm } from "@/lib/site";
import { Button } from "./ui";
import { HELP_QUESTION } from "./HelpBox";
import { useTurnstile } from "./useTurnstile";

/** /talk-to-our-engineers. The same checks, Turnstile and error handling as EnquiryForm; posts multipart so drawings can go with it. */
type V = { help: string; name: string; phone: string; email: string; company: string; city: string; soil: string; load: string; resistance: string; time: string; message: string; website: string };
type K = keyof V;
const empty: V = { help: "", name: "", phone: "", email: "", company: "", city: "", soil: "Not sure", load: "", resistance: "", time: "Any time", message: "", website: "" };
type Errors = Partial<Record<K | "files" | "form", string>>;

const rules: Partial<Record<K, (s: string) => string | undefined>> = {
  help: (s) => (s ? undefined : "Choose what you need help with."),
  name: (s) => (s.trim() ? undefined : "Enter your name."),
  phone: (s) => (s.replace(/\D/g, "").length >= 6 ? undefined : "Enter a phone number we can call."),
  email: (s) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? undefined : "Enter a valid email address, for example name@company.com."),
  city: (s) => (s.trim() ? undefined : "Enter the city and state of the site."),
  message: (s) => (s.trim() ? undefined : "Tell us about the site."),
};
const keys = Object.keys(rules) as K[];
const req = <span aria-hidden="true" className="ml-0.5 text-red-dark">*</span>;
const opt = <span className="font-normal text-muted"> (optional)</span>;
const open = { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0 } };
const size = (n: number) => n < 1024 * 1024 ? `${Math.ceil(n / 1024)} KB` : `${(n / 1024 / 1024).toLocaleString("en-IN", { maximumFractionDigits: 1 })} MB`;

export function EngineerForm() {
  const [v, setV] = useState<V>(empty);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "sent">("idle");
  const sent = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  const turnstile = useTurnstile("engineers");

  // A question sent from the Quick answers box arrives once, in "Site details".
  useEffect(() => {
    try {
      const q = sessionStorage.getItem(HELP_QUESTION);
      if (q) { sessionStorage.removeItem(HELP_QUESTION); setV((s) => ({ ...s, message: q })); }
    } catch { /* storage can be blocked */ }
  }, []);
  useEffect(() => {
    if (state === "done") { const t = setTimeout(() => setState("sent"), (SLOW + BASE) * 1000); return () => clearTimeout(t); }
    if (state === "sent") sent.current?.focus();
  }, [state]);

  const set = (k: K) => (e: { target: { value: string } }) => {
    setV({ ...v, [k]: e.target.value });
    if (errors.form || (errors[k] && !rules[k]?.(e.target.value))) setErrors({ ...errors, [k]: rules[k]?.(e.target.value) && errors[k], form: undefined });
  };
  const leave = (k: K) => () => { if (!rules[k]) return; setTouched({ ...touched, [k]: true }); setErrors({ ...errors, [k]: rules[k](v[k]) }); };
  const ok = (k: K) => !!touched[k] && !errors[k] && !rules[k]?.(v[k]);

  // A wrong or oversized choice is refused at once, so it is never sent.
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = [...(e.target.files ?? [])];
    const problem = fileProblem(chosen);
    setErrors({ ...errors, files: problem, form: undefined });
    setFiles(problem ? [] : chosen);
    if (problem) e.target.value = "";
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state !== "idle") return;
    const bad: Errors = {};
    for (const k of keys) { const msg = rules[k]!(v[k]); if (msg) bad[k] = msg; }
    const fp = fileProblem(files);
    if (fp) bad.files = fp;
    if (!turnstile.token()) bad.form = "Wait for the security check below to finish, then send again.";
    setErrors(bad);
    setTouched(Object.fromEntries(keys.map((k) => [k, true])));
    const first = Object.keys(bad)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    setState("sending");
    const form = new FormData();
    for (const [k, val] of Object.entries(v)) form.append(k, val);
    for (const f of files) form.append("files", f);
    form.append("turnstileToken", turnstile.token());
    try {
      await sendForm(form);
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
      <p className="max-w-[40ch] font-display text-h3 font-semibold">Thank you. An engineer will call you, usually within one business day.</p>
    </motion.div>
  );

  const note = (k: keyof Errors) => (
    <AnimatePresence initial={false}>
      {errors[k] && <motion.p key="e" id={`e-${k}`} className="overflow-hidden text-base text-red-dark" {...open}><span className="flex gap-2 pt-1.5"><CircleAlert aria-hidden className="mt-0.5 size-5 flex-none" />{errors[k]}</span></motion.p>}
    </AnimatePresence>
  );
  const tick = (k: K, at = "right-3 top-1/2 -translate-y-1/2") => (
    <AnimatePresence>{ok(k) && <motion.span key="ok" aria-hidden="true" className={`pointer-events-none absolute ${at}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><Check className="size-5 text-ink" /></motion.span>}</AnimatePresence>
  );
  const aria = (k: K | "files", help?: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": [help, errors[k] && `e-${k}`].filter(Boolean).join(" ") || undefined });
  const field = (k: K, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, wide = "") => (
    <div className={wide}>
      <label htmlFor={`f-${k}`} className="mb-1.5 block font-medium">{label}{rules[k] ? req : opt}</label>
      <div className="relative">
        <input id={`f-${k}`} name={k} aria-required={!!rules[k] || undefined} className={`field ${rules[k] ? "pr-10" : ""}`} value={v[k]} onChange={set(k)} onBlur={leave(k)} {...aria(k)} {...props} />
        {tick(k)}
      </div>
      {note(k)}
    </div>
  );
  const choice = (k: "soil" | "time", legend: string, options: readonly string[]) => (
    <fieldset className="sm:col-span-2">
      <legend className="mb-2 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={`flex min-h-11 cursor-pointer items-center border px-4 font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${v[k] === o ? "border-ink bg-ink text-white" : "border-line bg-white hover:bg-mist"}`}>
            <input type="radio" name={k} value={o} checked={v[k] === o} onChange={set(k)} className="sr-only" />{o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <p className="text-base text-muted sm:col-span-2">Fields marked <span className="text-red-dark">*</span> are required.</p>
      <div className="sm:col-span-2">
        <label htmlFor="f-help" className="mb-1.5 block font-medium">Help needed{req}</label>
        <div className="relative"><select id="f-help" name="help" aria-required className="field" value={v.help} onChange={set("help")} onBlur={leave("help")} {...aria("help")}><option value="">Select an option</option>{engineerForm.help.map((t) => <option key={t}>{t}</option>)}</select>{tick("help", "right-10 top-1/2 -translate-y-1/2")}</div>
        {note("help")}
      </div>
      {field("name", "Name", { type: "text", autoComplete: "name", autoCapitalize: "words" })}
      {field("phone", "Phone", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
      {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", autoCapitalize: "off", spellCheck: false })}
      {field("company", "Company", { type: "text", autoComplete: "organization", maxLength: 120 })}
      {field("city", "Site city and state", { type: "text", autoComplete: "off", maxLength: 120 }, "sm:col-span-2")}
      {choice("soil", "Soil", engineerForm.soil)}
      {field("load", "Connected load, transformer or DG size", { type: "text", autoComplete: "off", maxLength: 200 }, "sm:col-span-2")}
      {field("resistance", "Resistance to be reached, in ohms", { type: "text", inputMode: "decimal", autoComplete: "off", maxLength: 40 }, "sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]")}
      {choice("time", "Best time to call", engineerForm.time)}
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="mb-1.5 block font-medium">Site details{req}</label>
        <div className="relative"><textarea id="f-message" name="message" aria-required rows={6} className="field pr-10" value={v.message} onChange={set("message")} onBlur={leave("message")} {...aria("message")} />{tick("message", "right-3 top-3")}</div>
        {note("message")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-files" className="mb-1.5 block font-medium">Drawing or BOQ{opt}</label>
        <p id="h-files" className="mb-2 text-base text-muted">{engineerForm.files.label}.</p>
        <input ref={picker} id="f-files" name="files" type="file" multiple accept={engineerForm.files.ext.map((x) => `.${x}`).join(",")} onChange={pick} {...aria("files", "h-files")}
          className="block w-full text-base text-muted file:mr-4 file:min-h-11 file:cursor-pointer file:border-0 file:bg-ink file:px-4 file:font-semibold file:text-white hover:file:bg-[#0f1116]" />
        {files.length > 0 && <ul className="mt-3 text-base">{files.map((f) => <li key={f.name} className="border-t border-line py-2 last:border-b">{f.name} <span className="text-muted">{size(f.size)}</span></li>)}</ul>}
        {files.length > 0 && <button type="button" className="link mt-3 text-base" onClick={() => { setFiles([]); if (picker.current) picker.current.value = ""; }}>Remove the files</button>}
        {note("files")}
      </div>
      {/* Honeypot: hidden from people, bots fill it and the API drops the request. */}
      <input type="text" name="website" value={v.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
      <div className="sm:col-span-2">{turnstile.widget}</div>
      <div className="sm:col-span-2"><p className="mb-4 text-base text-muted">We use these details only to reply to your enquiry. <Link className="link" href="/privacy-policy">Read our privacy policy</Link>.</p><Button type="submit" className="w-full sm:w-auto" loading={state === "sending"}>{state === "done" ? <><svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><motion.path d="M4.5 12.5l5 5 10-11" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={slow} /></svg>Sent</> : <><Send aria-hidden />{state === "sending" ? "Sending" : "Send to our engineers"}</>}</Button>{note("form")}</div>
    </form>
  );
}
