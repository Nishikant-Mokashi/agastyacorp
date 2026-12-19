import { site } from "@/data/site";

const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export default function TopBar() {
  return (
    <div className="hidden bg-navy-950 text-[0.72rem] text-white/70 md:block">
      <div className="container-x flex h-10 items-center justify-between">
        <div className="flex items-center gap-7">
          {site.phones.map((p) => (
            <a key={p} href={tel(p)} className="transition-colors hover:text-gold">
              {p}
            </a>
          ))}
          <span className="h-3 w-px bg-white/20" />
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold">
            {site.email}
          </a>
        </div>
        <p className="tracking-[0.28em] uppercase text-gold/90">{site.pillars}</p>
      </div>
    </div>
  );
}
