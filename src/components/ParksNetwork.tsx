"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Reveal from "./Reveal";
import { parks } from "@/data/site";

const ParksMap = dynamic(() => import("./ParksMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-white/5" />,
});

/** Featured project beside a monochrome map with a pulsing gold pin. */
export default function ParksNetwork({ showCta = true }: { showCta?: boolean }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <Reveal variant="mask" className="h-[420px] overflow-hidden rounded-2xl lg:h-[560px]">
        <ParksMap parks={parks} />
      </Reveal>

      <div>
        <Reveal>
          <p className="eyebrow eyebrow-light">Featured Project</p>
          <h2 className="mt-5 text-4xl leading-[1.1] text-white md:text-5xl">
            Our presence in <span className="italic text-gold-light">Chakan</span>
          </h2>
        </Reveal>

        {parks.map((p, i) => (
          <Reveal key={p.name} delay={150 + i * 100} className="mt-10 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-gold/50 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-gold uppercase">
                {p.status}
              </span>
              <span className="text-xs tracking-wider text-white/50 uppercase">{p.category}</span>
            </div>
            <h3 className="mt-5 font-display text-3xl text-white">{p.name}</h3>
            <p className="mt-2 text-sm text-white/60">{p.location}</p>
            <p className="mt-5 font-display text-2xl italic text-gold-light">{p.area}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/75">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-2 h-px w-4 shrink-0 bg-gold" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal delay={300} className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact#site-visit" className="btn btn-gold">Book a Site Visit</Link>
          {showCta && (
            <Link href="/parks" className="btn btn-ghost">All Projects</Link>
          )}
        </Reveal>
      </div>
    </div>
  );
}
