import Link from "next/link";
import Logo from "./Logo";
import { nav, site, solutions } from "@/data/site";

export default function Footer() {
  const quick = nav
    .flatMap((n) => n.children ?? [n])
    .filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i)
    .slice(0, 7);

  return (
    <footer className="grain relative overflow-hidden bg-navy-950 text-white/70">
      {/* Giant watermark */}
      <p
        className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[22vw] leading-none text-white/[0.03] select-none"
        aria-hidden
      >
        Agastya
      </p>

      <div className="container-x relative z-[2] pt-20">
        {/* Top: statement + contact */}
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow eyebrow-light">{site.tagline}</p>
            <h2 className="mt-6 max-w-xl text-4xl leading-[1.1] text-white md:text-5xl">
              Let&apos;s build something <span className="italic text-gold-light">enduring</span>, together.
            </h2>
          </div>
          <div className="space-y-5 lg:text-right">
            <a href={`mailto:${site.email}`} className="link-luxe inline-block font-display text-2xl text-white md:text-3xl">
              {site.email}
            </a>
            <div className="flex flex-wrap gap-x-8 gap-y-2 lg:justify-end">
              {site.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="link-luxe text-lg text-white/80">
                  {p}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Middle: columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light className="h-20 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">{site.description}</p>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-semibold tracking-[0.25em] text-gold uppercase">Explore</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {quick.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-luxe hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-semibold tracking-[0.25em] text-gold uppercase">Verticals</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <Link href={`/solutions/${s.slug}`} className="link-luxe hover:text-white">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.68rem] font-semibold tracking-[0.25em] text-gold uppercase">Connect</h3>
            <ul className="mt-6 space-y-3 text-sm">
              <li><Link href="/contact" className="link-luxe hover:text-white">Get in Touch</Link></li>
              <li><Link href="/contact#site-visit" className="link-luxe hover:text-white">Partner With Us</Link></li>
              <li><Link href="/parks" className="link-luxe hover:text-white">Our Projects</Link></li>
              <li><a href={site.url} className="link-luxe hover:text-white">www.{site.domain}</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-[2] border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© {site.copyrightYear} {site.legalName}. All rights reserved.</p>
          <p className="tracking-[0.25em] text-white/50 uppercase">{site.pillars}</p>
        </div>
      </div>
    </footer>
  );
}
