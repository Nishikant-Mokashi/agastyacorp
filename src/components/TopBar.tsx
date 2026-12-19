import { site } from "@/data/site";

const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export default function TopBar() {
  return (
    <div className="hidden bg-brand-deep text-xs text-white/85 md:block">
      <div className="container-x flex h-9 items-center justify-between">
        <div className="flex items-center gap-6">
          <span>
            Phone:{" "}
            {site.phones.map((p, i) => (
              <span key={p}>
                {i > 0 && " / "}
                <a href={tel(p)} className="hover:text-white">{p}</a>
              </span>
            ))}
          </span>
          <a href={`mailto:${site.email}`} className="hover:text-white">
            Email: {site.email}
          </a>
        </div>
        <p className="tracking-[0.2em] uppercase text-white/70">{site.pillars}</p>
      </div>
    </div>
  );
}
