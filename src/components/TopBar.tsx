import { site } from "@/data/site";

export default function TopBar() {
  return (
    <div className="hidden bg-brand-deep text-xs text-white/85 md:block">
      <div className="container-x flex h-9 items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
            Phone: {site.phone}
          </a>
          <a href={`mailto:${site.emails.director}`} className="hover:text-white">
            Email: {site.emails.director}
          </a>
        </div>
        <p className="tracking-[0.2em] uppercase text-white/70">{site.pillars}</p>
      </div>
    </div>
  );
}
