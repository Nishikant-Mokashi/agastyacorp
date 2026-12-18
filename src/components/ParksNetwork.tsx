"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { parks } from "@/data/site";

const ParksMap = dynamic(() => import("./ParksMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-white/10" />,
});

export default function ParksNetwork({ showCta = true }: { showCta?: boolean }) {
  const states = [...new Set(parks.map((p) => p.state))];
  const [open, setOpen] = useState<string | null>(states[0] ?? null);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div className="h-[420px] overflow-hidden rounded-2xl border-4 border-white/20 shadow-2xl lg:h-[520px]">
        <ParksMap parks={parks} active={open} />
      </div>
      <div>
        <h2 className="mb-8 text-3xl font-bold text-white md:text-4xl">Network of Parks</h2>
        <ul className="divide-y divide-white/20 border-y border-white/20">
          {states.map((s) => {
            const list = parks.filter((p) => p.state === s);
            const isOpen = open === s;
            return (
              <li key={s}>
                <button
                  onClick={() => setOpen(isOpen ? null : s)}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-medium text-white"
                  aria-expanded={isOpen}
                >
                  {s} ({list.length})
                  <svg className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
                  </svg>
                </button>
                {isOpen && (
                  <ul className="space-y-2 pb-5">
                    {list.map((p) => (
                      <li key={p.name} className="rounded-lg bg-white/10 px-4 py-4 text-sm text-white">
                        <div className="flex items-start justify-between gap-3">
                          <span>
                            <span className="block font-medium">{p.name}</span>
                            <span className="text-white/70">{p.area}</span>
                          </span>
                          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand">{p.status}</span>
                        </div>
                        <ul className="mt-3 space-y-1 text-white/80">
                          {p.highlights.map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        {showCta && (
          <Link href="/parks" className="btn btn-white mt-8">
            View All Our Parks
          </Link>
        )}
      </div>
    </div>
  );
}
