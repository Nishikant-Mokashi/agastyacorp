"use client";

import { useState } from "react";
import { sectors } from "@/data/site";

export default function SectorsAccordion({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className={`border-t ${dark ? "border-white/15" : "border-navy/15"}`}>
      {sectors.map((s, i) => {
        const isOpen = open === i;
        return (
          <li key={s.title} className={`border-b ${dark ? "border-white/15" : "border-navy/15"}`}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center gap-6 py-7 text-left"
              aria-expanded={isOpen}
            >
              <span className={`font-display text-base italic ${isOpen ? (dark ? "text-gold" : "text-accent") : dark ? "text-white/40" : "text-navy/35"}`}>
                0{i + 1}
              </span>
              <span className={`flex-1 font-display text-2xl transition-colors ${dark ? "text-white" : "text-navy"}`}>{s.title}</span>
              <span
                className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                  isOpen
                    ? dark ? "rotate-45 border-gold bg-gold text-navy" : "rotate-45 border-navy bg-navy text-gold"
                    : dark ? "border-white/25 text-white" : "border-navy/20 text-navy"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <div className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className={`pb-8 pl-12 pr-16 leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{s.text}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
