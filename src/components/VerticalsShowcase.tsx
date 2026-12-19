"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { solutions } from "@/data/site";

/** Hover/tap a vertical on the left; the image and detail on the right cross-fade to it. */
export default function VerticalsShowcase() {
  const [active, setActive] = useState(0);
  const s = solutions[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <ul className="border-t border-white/10">
        {solutions.map((v, i) => {
          const on = i === active;
          return (
            <li key={v.slug} className="border-b border-white/10">
              <button
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-baseline gap-6 py-7 text-left"
                aria-expanded={on}
              >
                <span className={`font-display text-lg italic transition-colors ${on ? "text-gold" : "text-white/35"}`}>{v.number}</span>
                <span
                  className={`font-display text-2xl transition-all duration-500 md:text-[2rem] ${
                    on ? "translate-x-2 text-white" : "text-white/50 group-hover:text-white/80"
                  }`}
                >
                  {v.title}
                </span>
                <span className={`ml-auto self-center text-gold transition-all duration-500 ${on ? "opacity-100" : "-translate-x-3 opacity-0"}`}>→</span>
              </button>
              {/* Mobile: inline detail */}
              <div className={`grid transition-all duration-500 lg:hidden ${on ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl">
                    <Image src={v.image} alt={v.title} fill sizes="100vw" className="object-cover" />
                  </div>
                  <p className="text-sm leading-relaxed text-white/75">{v.description}</p>
                  <Link href={`/solutions/${v.slug}`} className="link-luxe mt-4 inline-block text-sm font-semibold text-gold">
                    Discover more
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Desktop: large visual */}
      <div className="relative hidden min-h-[560px] overflow-hidden rounded-2xl lg:block">
        {solutions.map((v, i) => (
          <Image
            key={v.slug}
            src={v.image}
            alt={v.title}
            fill
            sizes="55vw"
            className={`object-cover transition-all duration-[1200ms] ease-out ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 from-15% via-navy-950/80 via-55% to-navy-950/10" />
        <div key={s.slug} className="absolute inset-x-0 bottom-0 p-10">
          <p className="animate-fade-up font-display text-6xl italic text-gold/40">{s.number}</p>
          <h3 className="animate-fade-up mt-2 font-display text-4xl text-white" style={{ ["--delay" as string]: "80ms" }}>
            {s.title}
          </h3>
          <p className="animate-fade-up mt-4 max-w-lg leading-relaxed text-white/80" style={{ ["--delay" as string]: "160ms" }}>
            {s.description}
          </p>
          <ul className="animate-fade-up mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/75" style={{ ["--delay" as string]: "240ms" }}>
            {s.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="mt-2 h-1 w-3 shrink-0 bg-gold" />
                {p}
              </li>
            ))}
          </ul>
          <Link href={`/solutions/${s.slug}`} className="btn btn-ghost animate-fade-up mt-8" style={{ ["--delay" as string]: "320ms" }}>
            Discover More
          </Link>
        </div>
      </div>
    </div>
  );
}
