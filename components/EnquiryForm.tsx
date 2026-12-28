"use client";

import { CircleAlert, Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { sendEnquiry, type Enquiry } from "@/lib/enquiry";
import { accessories, joints, productBySlug } from "@/lib/products";
import { site } from "@/lib/site";
import { Button } from "./ui";
import { useTurnstile } from "./useTurnstile";

const types = ["Price for material", "Supply and installation", "Datasheet or certificate", "Existing order", "Testing or maintenance (AMC)", "Something else"];
const empty: Enquiry = { inquiryType: "", title: "", name: "", email: "", phone: "", message: "", website: "" };
type Errors = Partial<Record<keyof Enquiry | "form", string>>;

export function EnquiryForm() {
  const [v, setV] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const turnstile = useTurnstile("contact");

  // ?product=slug, ?item=accessory-id and ?type=datasheet fill in the first two fields.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = productBySlug(q.get("product") ?? "");
    const item = [...accessories, ...joints].find((a) => a.id === q.get("item"));
    const datasheet = q.get("type") === "datasheet";
    const name = item?.name ?? p?.name;
    if (name || datasheet) setV((s) => ({ ...s, inquiryType: datasheet ? types[2] : types[0], title: name ? `Ash® ${name}` : s.title }));
  }, []);

  const set = (k: keyof Enquiry) => (e: { target: { value: string } }) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined, form: undefined }); };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const bad: Errors = {};
    if (!v.inquiryType) bad.inquiryType = "Choose what this is about.";
    if (!v.title.trim()) bad.title = "Add the product or a short subject.";
    if (!v.name.trim()) bad.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) bad.email = "Enter a valid email address, for example name@company.com.";
    if (!v.message.trim()) bad.message = "Tell us what you need.";
    if (!turnstile.token()) bad.form = "Wait for the security check below to finish, then send again.";
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) return document.getElementById(`f-${first}`)?.focus();
    setState("sending");
    try {
      setState(await sendEnquiry(v, turnstile.token()));
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "The enquiry was not sent. Try again, or call us." });
      setState("idle");
    } finally {
      turnstile.reset();
    }
  }

  if (state === "sent") return (
    <div role="status" className="border-t-4 border-red bg-mist p-8">
      <h2 className="text-[2rem]">Enquiry sent</h2>
      <p className="mt-3 max-w-[56ch] text-muted">We usually reply within one business day. A copy has been sent to {v.email}.</p>
      <Button variant="line" className="mt-6 bg-white" onClick={() => { setV(empty); setState("idle"); }}>Send another enquiry</Button>
    </div>
  );

  const note = (k: keyof Errors) => errors[k] && <p id={`e-${k}`} className="mt-1.5 flex gap-2 text-base text-red-dark"><CircleAlert aria-hidden className="mt-0.5 size-5 flex-none" />{errors[k]}</p>;
  const field = (k: keyof Enquiry, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1.5 block font-medium">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <input id={`f-${k}`} name={k} className="field" value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} {...props} />
      {note(k)}
    </div>
  );

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="f-inquiryType" className="mb-1.5 block font-medium">What is this about?</label>
        <select id="f-inquiryType" name="inquiryType" className="field" value={v.inquiryType} onChange={set("inquiryType")} aria-invalid={!!errors.inquiryType} aria-describedby={errors.inquiryType ? "e-inquiryType" : undefined}><option value="">Select an option</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
        {note("inquiryType")}
      </div>
      {field("title", "Product or subject")}
      {field("name", "Name", { autoComplete: "name" })}
      {field("phone", "Phone", { type: "tel", autoComplete: "tel" }, true)}
      <div className="sm:col-span-2">{field("email", "Email", { type: "email", autoComplete: "email" })}</div>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="mb-1.5 block font-medium">Items and quantities, or site details</label>
        <p id="h-message" className="mb-2 text-base text-muted">For example: Ash-39/3, 10 nos, with 20 bags of compound, delivery to Kanpur.</p>
        <textarea id="f-message" name="message" rows={6} className="field" value={v.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "h-message e-message" : "h-message"} />
        {note("message")}
      </div>
      {/* Honeypot: hidden from people, bots fill it and the API drops the request. */}
      <input type="text" name="website" value={v.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />
      <div className="sm:col-span-2">{turnstile.widget}</div>
      <div className="sm:col-span-2"><Button type="submit" className="w-full sm:w-auto" loading={state === "sending"}><Send aria-hidden />{state === "sending" ? "Sending" : "Send enquiry"}</Button>{note("form")}
        <p className="mt-4 text-base text-muted"><Mail aria-hidden className="mr-2 inline size-5 align-text-bottom" />Or attach your BOQ to an email: <a className="link whitespace-nowrap" href={`mailto:${site.email}`}>{site.email}</a></p></div>
    </form>
  );
}
