import { marqueeWords } from "@/data/site";

/** Endless ribbon of the brand's themes; pauses on hover. */
export default function Marquee() {
  const row = [...marqueeWords, ...marqueeWords];
  return (
    <div className="marquee relative overflow-hidden border-y border-white/10 bg-navy py-7 text-white" aria-hidden>
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((k) => (
          <div key={k} className="flex items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className={`px-8 font-display text-3xl md:text-4xl ${i % 2 ? "italic text-gold-light" : "text-white/90"}`}>{w}</span>
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="currentColor">
                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
