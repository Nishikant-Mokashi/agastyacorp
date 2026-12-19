import { services } from "@/data/site";

const icons = [
  // land aggregation – grid
  "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  // acquisition – key
  "M15 7a4 4 0 1 1-3.9 4.9L3 20v-3l2-2v-2h2l1.9-1.9A4 4 0 0 1 15 7Zm1 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  // industrial park – factory
  "M2 21V10l6 4V10l6 4V5h3l1 9h4v7H2Z",
  // infrastructure – road
  "M9 3h2l-1 18H6L9 3Zm4 0h2l3 18h-4l-1-18ZM11.5 6v2m0 3v2m0 3v2",
  // plots – map pin
  "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  // warehouse
  "M2 9 12 3l10 6v12H2V9Zm4 4v8h12v-8H6Zm2 2h8m-8 3h8",
  // residential – house/building
  "M3 21V11l9-8 9 8v10h-6v-6H9v6H3Z",
];

export default function ServicesGrid({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s, i) => (
        <div
          key={s.title}
          className={`group rounded-2xl p-7 transition hover:-translate-y-1 hover:shadow-xl ${
            dark ? "bg-white/10 text-white backdrop-blur" : "border border-gray-200 bg-white hover:border-brand"
          } ${i === services.length - 1 ? "lg:col-span-2" : ""}`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`grid h-12 w-12 place-items-center rounded-xl transition ${
                dark ? "bg-white text-brand" : "bg-brand-light text-brand group-hover:bg-brand group-hover:text-white"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                <path d={icons[i % icons.length]} />
              </svg>
            </span>
            <span className={`text-3xl font-bold ${dark ? "text-white/25" : "text-brand/15"}`}>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3 className={`mt-5 text-lg font-semibold ${dark ? "" : "text-ink"}`}>{s.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}>{s.text}</p>
        </div>
      ))}
    </div>
  );
}
