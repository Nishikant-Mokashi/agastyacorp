import Link from "next/link";
import Logo from "./Logo";
import { nav, site, solutions, parks } from "@/data/site";

export default function Footer() {
  const states = [...new Set(parks.map((p) => p.state))];
  return (
    <footer className="bg-brand-deep text-white/80">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light className="h-24 w-auto" />
          <p className="mt-5 text-sm leading-relaxed">{site.description}</p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {nav.flatMap((n) => n.children ?? [n]).filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i).slice(0, 7).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Business Verticals</h3>
          <ul className="space-y-2 text-sm">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-3 mt-6 font-semibold text-white">Our Projects</h3>
          <ul className="space-y-2 text-sm">
            {states.map((s) => (
              <li key={s}>
                <Link href="/parks" className="hover:text-white">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Get in Touch</h3>
          <ul className="space-y-3 text-sm">
            {site.address && <li>{site.address}</li>}
            {site.phone && (
              <li>
                Phone: <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a>
              </li>
            )}
            <li>
              <span className="block text-white/60">Bholessh Jadhav, Director</span>
              <a href={`mailto:${site.emails.director}`} className="hover:text-white">
                {site.emails.director}
              </a>
            </li>
            <li>
              <span className="block text-white/60">Enquiries</span>
              <a href={`mailto:${site.emails.bholessh}`} className="hover:text-white">
                {site.emails.bholessh}
              </a>
            </li>
            <li>
              <span className="block text-white/60">Website</span>
              <a href={site.url} className="hover:text-white">
                www.{site.domain}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© {site.copyrightYear} {site.legalName}. All rights reserved.</p>
          <p className="tracking-[0.25em] uppercase text-white/60">{site.tagline} · {site.pillars}</p>
        </div>
      </div>
    </footer>
  );
}
