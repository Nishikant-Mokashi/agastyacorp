"use client";

import { useState } from "react";
import { sectors } from "@/data/site";

export default function SectorsAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="space-y-3">
      {sectors.map((s, i) => {
        const isOpen = open === i;
        return (
          <li key={s.title} className={`overflow-hidden rounded-xl border transition-colors ${isOpen ? "border-brand bg-brand-light" : "border-gray-200 bg-white"}`}>
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between px-6 py-4 text-left font-semibold"
              aria-expanded={isOpen}
            >
              <span className={isOpen ? "text-brand" : ""}>{s.title}</span>
              <span className={`grid h-7 w-7 place-items-center rounded-full text-lg ${isOpen ? "bg-brand text-white" : "bg-brand-light text-brand"}`}>
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{s.text}</p>}
          </li>
        );
      })}
    </ul>
  );
}
