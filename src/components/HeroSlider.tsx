"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { heroSlides, site } from "@/data/site";

const DURATION = 7000;

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setI((n) => (n + 1) % heroSlides.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
  }, [i, paused, next]);

  const slide = heroSlides[i];
  const words = slide.title.split(" ");

  return (
    <section
      className="grain relative isolate h-[calc(100svh-6rem)] min-h-[620px] md:h-[calc(100svh-8.5rem)] overflow-hidden bg-navy-950 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* Slides */}
      {heroSlides.map((s, idx) => (
        <div
          key={s.label}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${idx === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <Image
            src={s.image}
            alt=""
            fill
            sizes="100vw"
            preload={idx === 0}
            className={`object-cover ${idx === i ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/65 to-navy-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />

      {/* Decorative gold frame lines */}
      <div className="pointer-events-none absolute inset-6 z-[1] hidden border border-white/10 md:block" />

      {/* Content */}
      <div className="container-x relative z-[2] flex h-full flex-col justify-center pb-28">
        <p className="eyebrow eyebrow-light animate-fade-up" style={{ ["--delay" as string]: "200ms" }}>
          {site.pillars}
        </p>

        <h1 key={`h-${i}`} className="mt-7 max-w-4xl text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[5.4rem]">
          {words.map((w, wi) => (
            <span key={wi}>
              <span className="word">
                <span style={{ ["--delay" as string]: `${300 + wi * 90}ms` }} className={wi === words.length - 1 ? "italic text-gold-light" : ""}>
                  {w}
                </span>
              </span>
              {wi < words.length - 1 && " "}
            </span>
          ))}
        </h1>

        <p
          key={`p-${i}`}
          className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          style={{ ["--delay" as string]: `${500 + words.length * 90}ms` }}
        >
          {slide.subtitle}
        </p>

        <div className="animate-fade-up mt-10 flex flex-wrap gap-4" style={{ ["--delay" as string]: "900ms" }}>
          <Link href="/services" className="btn btn-gold">Explore Opportunities</Link>
          <Link href="/contact#site-visit" className="btn btn-ghost">Partner With Us</Link>
        </div>
      </div>

      {/* Slide navigation with progress */}
      <div className="absolute inset-x-0 bottom-0 z-[2] border-t border-white/10 bg-navy-950/40 backdrop-blur-md">
        <div className="container-x grid grid-cols-4">
          {heroSlides.map((s, idx) => (
            <button
              key={s.label}
              onClick={() => setI(idx)}
              className={`group relative py-5 text-left transition-colors ${idx === i ? "text-white" : "text-white/45 hover:text-white/80"}`}
              aria-label={`Show slide ${idx + 1}: ${s.label}`}
              aria-current={idx === i}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
              {idx === i && (
                <span
                  key={`bar-${i}-${paused}`}
                  className="absolute left-0 top-0 h-px w-full origin-left bg-gold"
                  style={{ animation: paused ? "none" : `progress ${DURATION}ms linear forwards`, transform: paused ? "scaleX(1)" : undefined }}
                />
              )}
              <span className="font-display text-sm italic text-gold">0{idx + 1}</span>
              <span className="ml-3 hidden text-[0.7rem] font-semibold tracking-[0.22em] uppercase sm:inline">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-24 right-8 z-[2] hidden flex-col items-center gap-3 lg:flex" aria-hidden>
        <span className="text-[0.6rem] font-semibold tracking-[0.35em] text-white/60 uppercase [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-16 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gold" style={{ animation: "scroll-cue 2.2s ease-in-out infinite" }} />
        </span>
      </div>
    </section>
  );
}
