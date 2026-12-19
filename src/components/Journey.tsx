import Reveal from "./Reveal";
import { journey } from "@/data/site";

/** Company milestones on a vertical gold timeline, alternating sides on desktop. */
export default function Journey() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <span className="absolute bottom-0 left-[1.15rem] top-0 w-px bg-white/15 md:left-1/2" aria-hidden />
      <Reveal variant="none" className="absolute bottom-0 left-[1.15rem] top-0 w-px md:left-1/2">
        <span className="line-draw-y block h-full w-px bg-gold" />
      </Reveal>
      <ol className="space-y-12">
        {journey.map((j, i) => {
          const right = i % 2 === 1;
          return (
            <Reveal
              as="li"
              key={j.year}
              variant={right ? "right" : "left"}
              className="relative grid pl-14 md:grid-cols-2 md:gap-16 md:pl-0"
            >
              <span className="absolute left-[1.15rem] top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-navy bg-gold ring-4 ring-gold/20 md:left-1/2" />
              <div className={right ? "md:col-start-2" : "md:text-right"}>
                <p className="font-display text-4xl italic text-gold md:text-5xl">{j.year}</p>
                <p className="mt-3 leading-relaxed text-white/75">{j.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}
