"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/site";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setN(value);
        return;
      }
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1800, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {String(n).padStart(2, "0")}
      {suffix}
    </span>
  );
}

export default function Counters({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 ${dark ? "divide-white/10" : "divide-navy/10"} lg:divide-x`}>
      {stats.map((s) => (
        <div key={s.label} className="px-4 py-8 text-center lg:px-8">
          <div className={`font-display text-6xl md:text-7xl ${dark ? "text-white" : "text-navy"}`}>
            <Counter value={s.value} suffix={s.suffix} />
          </div>
          <span className="mx-auto mt-5 block h-px w-10 bg-gold" />
          <p className={`mt-5 whitespace-pre-line text-xs font-semibold tracking-[0.2em] uppercase ${dark ? "text-white/60" : "text-muted"}`}>
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
