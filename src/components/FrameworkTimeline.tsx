import Reveal from "./Reveal";
import { framework } from "@/data/site";

/** Five-step investment framework: horizontal timeline on desktop, vertical on mobile. A gold line draws across on reveal. */
export default function FrameworkTimeline({ dark = false }: { dark?: boolean }) {
  return (
    <Reveal variant="none" className="relative">
      {/* desktop connecting line */}
      <div className={`absolute left-0 right-0 top-7 hidden h-px lg:block ${dark ? "bg-white/15" : "bg-navy/10"}`} />
      <div className={`line-draw absolute left-0 right-0 top-7 hidden h-px lg:block ${dark ? "bg-gold" : "bg-accent"}`} />

      <ol className="grid gap-10 lg:grid-cols-5 lg:gap-8">
        {framework.map((f, i) => (
          <Reveal as="li" key={f.step} delay={200 + i * 150} className="relative flex gap-6 lg:block">
            {/* mobile connecting line */}
            {i < framework.length - 1 && (
              <span className={`absolute bottom-[-2.5rem] left-7 top-14 w-px lg:hidden ${dark ? "bg-white/15" : "bg-navy/10"}`} />
            )}
            <span
              className={`relative z-[1] grid h-14 w-14 shrink-0 place-items-center rounded-full border font-display text-lg italic ${
                dark ? "border-gold/60 bg-navy text-gold" : "border-accent bg-white text-accent"
              }`}
            >
              {f.step}
            </span>
            <div className="lg:mt-8">
              <h3 className={`font-display text-2xl ${dark ? "text-white" : "text-navy"}`}>{f.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{f.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Reveal>
  );
}
