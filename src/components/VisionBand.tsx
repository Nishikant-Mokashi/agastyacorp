import Reveal from "./Reveal";
import { vision } from "@/data/site";

const icons = [
  // vision – eye
  "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  // mission – compass
  "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4 6-2.5 5.5L8 16l2.5-5.5L16 8Z",
  // commitment – shield
  "M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm-3 10 2 2 4-4",
];

export default function VisionBand({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-2xl md:grid-cols-3 ${dark ? "bg-white/10" : "bg-navy/10"}`}>
      {vision.map((v, i) => (
        <Reveal key={v.title} delay={i * 120} variant="fade" className={`p-10 md:p-12 ${dark ? "bg-navy" : "bg-white"}`}>
          <svg viewBox="0 0 24 24" className={`h-9 w-9 ${dark ? "text-gold" : "text-accent"}`} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d={icons[i]} />
          </svg>
          <h3 className={`mt-8 font-display text-3xl ${dark ? "text-white" : "text-navy"}`}>{v.title}</h3>
          <span className="mt-5 block h-px w-12 bg-gold" />
          <p className={`mt-5 leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{v.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
