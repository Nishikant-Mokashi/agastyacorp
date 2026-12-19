"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, site } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setExpanded(null);
  }

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string, children?: { href: string }[]) =>
    pathname === href.split("#")[0] || children?.some((c) => pathname === c.href.split("#")[0]);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ${
        scrolled ? "border-navy/10 bg-white/85 shadow-[0_10px_40px_-20px_rgba(10,26,58,0.35)] backdrop-blur-xl" : "border-transparent bg-white"
      }`}
    >
      <div className={`container-x flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-[76px]" : "h-24"}`}>
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo className={`w-auto transition-[height] duration-500 ${scrolled ? "h-[62px]" : "h-[80px]"}`} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center lg:flex" aria-label="Main">
          {nav.map((item) => {
            const active = isActive(item.href, item.children);
            return (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`relative flex items-center gap-1.5 px-3 py-3 text-[0.8rem] font-semibold tracking-[0.06em] uppercase transition-colors xl:px-4 ${
                    active ? "text-navy" : "text-ink/70 hover:text-navy"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <svg className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
                    </svg>
                  )}
                  <span
                    className={`absolute inset-x-3 bottom-1.5 h-px origin-left bg-accent transition-transform duration-500 xl:inset-x-4 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul className="overflow-hidden rounded-2xl border border-navy/5 bg-white p-2 shadow-[0_30px_60px_-25px_rgba(10,26,58,0.45)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="group/item flex items-center justify-between rounded-xl px-4 py-3 text-sm text-ink/80 transition hover:bg-ivory hover:text-navy"
                          >
                            {c.label}
                            <span className="text-accent opacity-0 transition group-hover/item:translate-x-0.5 group-hover/item:opacity-100">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
          <Link href="/contact#site-visit" className="btn btn-primary ml-4 !px-6 !py-3 !text-[0.72rem]">
            Enquire
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-navy/15 text-navy lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <span className="relative block h-3 w-5">
            <span className="absolute left-0 top-0 h-px w-5 bg-current" />
            <span className="absolute left-0 top-1.5 h-px w-5 bg-current" />
            <span className="absolute left-0 top-3 h-px w-5 bg-current" />
          </span>
        </button>
      </div>
    </header>

      {/* Mobile nav: full-screen panel (outside the header so its blur doesn't clip it) */}
      <div
        className={`fixed inset-0 z-[80] overflow-y-auto bg-navy-950 px-6 pb-10 pt-24 text-white transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <button
          className="absolute right-5 top-6 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item, i) => (
              <li
                key={item.label}
                className={`border-b border-white/10 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                {item.children ? (
                  <>
                    <button
                      className="flex w-full items-center justify-between py-5 text-left font-display text-2xl"
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-expanded={expanded === item.label}
                    >
                      {item.label}
                      <span className="text-gold">{expanded === item.label ? "−" : "+"}</span>
                    </button>
                    {expanded === item.label && (
                      <ul className="pb-5 pl-1">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-2 text-sm text-white/70 hover:text-gold">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className="block py-5 font-display text-2xl">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-2 text-sm text-white/70">
            <a href={`mailto:${site.email}`} className="block hover:text-gold">{site.email}</a>
            {site.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block hover:text-gold">{p}</a>
            ))}
          </div>
          <Link href="/contact#site-visit" className="btn btn-gold mt-8">Enquire Now</Link>
        </nav>
      </div>
    </>
  );
}
