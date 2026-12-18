"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { solutions } from "@/data/site";

export default function OfferingsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]"
      >
        {solutions.map((s) => (
          <article
            key={s.slug}
            className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-xl bg-white text-ink shadow-lg sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={s.image}
                alt={s.title}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 85vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-brand">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.short}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {s.points.slice(0, 2).map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-brand">–</span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={`/solutions/${s.slug}`} className="btn btn-outline mt-5 !py-2 text-sm">
                Know More
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            onClick={() => scroll(d)}
            aria-label={d < 0 ? "Previous" : "Next"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-brand"
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
    </div>
  );
}
