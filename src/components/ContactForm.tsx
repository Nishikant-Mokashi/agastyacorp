"use client";

import { useState } from "react";
import { site } from "@/data/site";

/**
 * No backend yet: on submit this opens the visitor's email client with the
 * enquiry pre-filled to the director, cc'ing Bholessh. Swap for an API route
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
      `Space required: ${get("space")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.emails.director}?cc=${site.emails.bholessh}&subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const input =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input name="name" required placeholder="Full name *" className={input} />
      <input name="company" placeholder="Company" className={input} />
      <input name="email" type="email" required placeholder="Email *" className={input} />
      <input name="phone" type="tel" required placeholder="Phone *" className={input} />
      <select name="type" className={input} defaultValue="General Enquiry">
        <option>General Enquiry</option>
        <option>Book a Site Visit</option>
        <option>Leasing Enquiry</option>
        <option>Built-to-Suit Requirement</option>
        <option>EPC Services</option>
        <option>Land Partnership</option>
      </select>
      <input name="space" placeholder="Space required (sq ft)" className={input} />
      <textarea name="message" rows={5} placeholder="Your message" className={`${input} sm:col-span-2`} />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary">
          Submit Enquiry
        </button>
        {sent && <p className="text-sm text-brand">Your email app should open with the enquiry ready to send.</p>}
      </div>
    </form>
  );
}
