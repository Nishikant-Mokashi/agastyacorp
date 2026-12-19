"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import { portfolio, type PortfolioProject } from "@/data/site";

/** Card whose photos cross-fade while hovered (or focused). */
function ProjectTile({ p, i }: { p: PortfolioProject; i: number }) {
  const [active, setActive] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active || p.images.length < 2) return;
    const t = setInterval(() => setN((x) => (x + 1) % p.images.length), 1400);
    return () => clearInterval(t);
  }, [active, p.images.length]);

  return (
    <Reveal delay={(i % 3) * 100}>
      <div
        className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy"
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => {
          setActive(false);
          setN(0);
        }}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        tabIndex={0}
      >
        {p.images.map((src, k) => (
          <Image
            key={src}
            src={src}
            alt={k === 0 ? `${p.name}, ${p.location}` : ""}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className={`object-cover transition-all duration-1000 ease-out ${k === n ? "opacity-100" : "opacity-0"} ${active ? "scale-105" : "scale-100"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
        {/* photo indicators */}
        <div className="absolute right-5 top-5 flex gap-1.5">
          {p.images.map((src, k) => (
            <span key={src} className={`h-1 rounded-full transition-all duration-500 ${k === n ? "w-6 bg-gold" : "w-2 bg-white/50"}`} />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="font-display text-2xl text-white">{p.name}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-white/70">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-gold" fill="currentColor" aria-hidden>
              <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
            {p.location}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export default function PortfolioGrid({ limit }: { limit?: number }) {
  const list = limit ? portfolio.slice(0, limit) : portfolio;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p, i) => (
        <ProjectTile key={p.name} p={p} i={i} />
      ))}
    </div>
  );
}
