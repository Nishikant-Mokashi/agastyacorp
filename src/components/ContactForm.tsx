"use client";

import { useState } from "react";
import { site } from "@/data/site";

const types = [
  "General Enquiry",
  "Book a Site Visit",
  "Industrial Plots / Warehousing",
  "Land Aggregation / Acquisition",
  "Investment Partnership",
  "Joint Development",
];

/**
 * No backend yet: on submit this opens the visitor's email client with the
 * enquiry pre-filled to info@agastyacorp.com. Swap for an API route
 * (e.g. nodemailer) once SMTP details are available.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `${get("type")} – ${get("name")}${get("company") ? ` (${get("company")})` : ""}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Enquiry type: ${get("type")}`,
      `Location / size of interest: ${get("space")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input =
    "peer w-full border-0 border-b border-navy/20 bg-transparent px-0 pb-3 pt-6 text-[0.95rem] text-navy outline-none transition-colors placeholder:text-transparent focus:border-accent";
  const label =
    "pointer-events-none absolute left-0 top-6 text-sm text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-[0.65rem] peer-focus:tracking-[0.2em] peer-focus:text-accent peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[0.65rem] peer-[:not(:placeholder-shown)]:tracking-[0.2em] peer-[:not(:placeholder-shown)]:uppercase";

  const Field = ({ name, text, type = "text", required = false, wide = false }: { name: string; text: string; type?: string; required?: boolean; wide?: boolean }) => (
    <label className={`relative block ${wide ? "sm:col-span-2" : ""}`}>
      <input name={name} type={type} required={required} placeholder={text} className={input} />
      <span className={label}>
        {text}
        {required && " *"}
      </span>
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {Field({ name: "name", text: "Full name", required: true })}
      {Field({ name: "company", text: "Company" })}
      {Field({ name: "email", text: "Email", type: "email", required: true })}
      {Field({ name: "phone", text: "Phone", type: "tel", required: true })}
      <label className="relative block">
        <span className="block text-[0.65rem] tracking-[0.2em] text-accent uppercase">Enquiry type</span>
        <select name="type" defaultValue={types[0]} className="mt-1 w-full border-0 border-b border-navy/20 bg-transparent px-0 pb-3 pt-2 text-[0.95rem] text-navy outline-none focus:border-accent">
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      {Field({ name: "space", text: "Location / size of interest" })}
      <label className="relative block sm:col-span-2">
        <textarea name="message" rows={4} placeholder="Your message" className={`${input} resize-none`} />
        <span className={label}>Your message</span>
      </label>
      <div className="mt-4 flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit" className="btn btn-primary">
          Submit Enquiry
        </button>
        {sent && <p className="text-sm text-accent">Your email app should open with the enquiry ready to send.</p>}
      </div>
    </form>
  );
}
