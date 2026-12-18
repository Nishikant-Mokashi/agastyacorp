"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/site";

export default function HeroSlider() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[calc(100vh-6rem)] min-h-[520px] overflow-hidden bg-brand-deep">
      {heroSlides.map((s, idx) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <Image
            src={s.image}
            alt=""
            fill
            sizes="100vw"
            preload={idx === 0}
            className={`object-cover transition-transform duration-[7000ms] ${idx === i ? "scale-110" : "scale-100"}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/30 to-transparent" />
        </div>
      ))}

      <div className="container-x relative flex h-full flex-col items-center justify-end pb-24 text-center text-white">
        <h1
          key={i}
          className="max-w-4xl animate-[fadeUp_0.8s_ease] rounded-2xl bg-white/10 px-8 py-4 text-3xl font-bold backdrop-blur-sm md:text-5xl"
        >
          {heroSlides[i].title}
        </h1>
        <p className="mt-5 text-lg text-white/90 md:text-xl">{heroSlides[i].subtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/parks" className="btn btn-white">Explore Our Parks</Link>
          <Link href="/contact" className="btn border-[1.5px] border-white text-white hover:bg-white hover:text-brand">
            Talk to Us
          </Link>
        </div>
        <div className="mt-10 flex gap-2">
          {heroSlides.map((s, idx) => (
            <button
              key={s.title}
              onClick={() => setI(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${idx === i ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
