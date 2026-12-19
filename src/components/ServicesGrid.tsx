import Reveal from "./Reveal";
import { services } from "@/data/site";

const icons = [
  // land aggregation – grid
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  // acquisition – key
  "M15 7a4 4 0 1 1-3.9 4.9L3 20v-3l2-2v-2h2l1.9-1.9A4 4 0 0 1 15 7Zm1 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  // industrial park – factory
  "M2 21V10l6 4V10l6 4V5h3l1 9h4v7H2Z",
  // infrastructure – road
  "M9 3h2l-1 18H6L9 3Zm4 0h2l3 18h-4l-1-18Z",
  // plots – map pin
  "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  // warehouse
  "M2 9 12 3l10 6v12H2V9Zm4 4v8h12v-8H6Zm2 2h8m-8 3h8",
  // residential – house
  "M3 21V11l9-8 9 8v10h-6v-6H9v6H3Z",
];

/** The 7 services. `dark` renders on navy with gold accents. */
export default function ServicesGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4 ${dark ? "bg-white/10" : "bg-navy/10"}`}>
      {services.map((s, i) => (
        <Reveal
          key={s.title}
          delay={(i % 4) * 90}
          variant="fade"
          className={`group relative overflow-hidden p-8 transition-colors duration-500 md:p-10 ${
            dark ? "bg-navy hover:bg-navy-950" : "bg-white hover:bg-ivory"
          } ${i === services.length - 1 ? "lg:col-span-2" : ""}`}
        >
          {/* gold sweep line */}
          <span className={`absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 ${dark ? "bg-gold" : "bg-accent"} transition-transform duration-700 group-hover:scale-x-100`} />
          <div className="flex items-start justify-between">
            <span
              className={`grid h-14 w-14 place-items-center rounded-full border transition-all duration-500 ${
                dark
                  ? "border-gold/40 text-gold group-hover:bg-gold group-hover:text-navy"
                  : "border-navy/15 text-navy group-hover:border-navy group-hover:bg-navy group-hover:text-gold"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                <path d={icons[i % icons.length]} />
              </svg>
            </span>
            <span className={`font-display text-4xl italic ${dark ? "text-white/15" : "text-navy/10"}`}>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className={`mt-8 font-display text-2xl leading-snug ${dark ? "text-white" : "text-navy"}`}>{s.title}</h3>
          <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>{s.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
