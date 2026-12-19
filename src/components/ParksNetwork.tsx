"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import Reveal from "./Reveal";
import { landBankAcres, parks, type ParkCategory } from "@/data/site";

const ParksMap = dynamic(() => import("./ParksMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-white/5" />,
});

const cats: { key: ParkCategory; dot: string }[] = [
  { key: "Industrial", dot: "bg-gold" },
  { key: "Land Bank", dot: "bg-[#4f8cff]" },
  { key: "Residential", dot: "bg-[#2fbf8f]" },
];

/** Land bank & projects: colour-coded map beside a filterable list. */
export default function ParksNetwork({ showCta = true }: { showCta?: boolean }) {
  const [cat, setCat] = useState<ParkCategory>("Land Bank");
  const list = parks.filter((p) => p.category === cat);

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <Reveal variant="mask" className="relative h-[440px] overflow-hidden rounded-2xl lg:sticky lg:top-28 lg:h-[600px]">
        <ParksMap parks={parks} />
        <div className="absolute bottom-4 left-4 z-[500] flex gap-4 rounded-full bg-navy-950/85 px-5 py-2.5 text-[0.7rem] text-white backdrop-blur">
          {cats.map((c) => (
            <span key={c.key} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} />
              {c.key}
            </span>
          ))}
        </div>
      </Reveal>

      <div>
        <Reveal>
          <p className="eyebrow eyebrow-light">Land Bank &amp; Projects</p>
          <h2 className="mt-5 text-4xl leading-[1.1] text-white md:text-5xl">
            <span className="italic text-gold-light">{landBankAcres}+ acres</span> across Pune&apos;s growth corridors
          </h2>
          <p className="mt-5 leading-relaxed text-white/65">
            Land bank and projects in Chakan, Talegaon, Ranjangaon and Bhiwandi — with residential plotting in Chakan, Mahalunge, Varale, Bhose and Purandar, and farmhouse plots in Bhor.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-8 flex flex-wrap gap-2" >
          {cats.map((c) => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                cat === c.key ? "border-gold bg-gold text-navy" : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
              }`}
              aria-pressed={cat === c.key}
            >
              <span className={`h-2 w-2 rounded-full ${c.dot}`} />
              {c.key} ({parks.filter((p) => p.category === c.key).length})
            </button>
          ))}
        </Reveal>

        <ul className="mt-6 border-t border-white/10">
          {list.map((p) => (
            <li key={p.name} className="animate-fade-up flex items-baseline justify-between gap-4 border-b border-white/10 py-5">
              <span>
                <span className="block font-display text-xl text-white">{p.name}</span>
                <span className="text-sm text-white/55">{p.location}</span>
              </span>
              <span className="shrink-0 text-right font-display italic text-gold-light">{p.area}</span>
            </li>
          ))}
        </ul>

        <Reveal delay={200} className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact#site-visit" className="btn btn-gold">Book a Site Visit</Link>
          {showCta && (
            <Link href="/parks" className="btn btn-ghost">All Projects</Link>
          )}
        </Reveal>
      </div>
    </div>
  );
}
