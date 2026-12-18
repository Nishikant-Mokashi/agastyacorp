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
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1500, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Counters() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-brand/10 shadow-xl lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-white px-6 py-10 text-center">
          <div className="text-4xl font-bold text-brand md:text-5xl">
            <Counter value={s.value} suffix={s.suffix} />
          </div>
          <p className="mt-3 whitespace-pre-line text-sm text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
