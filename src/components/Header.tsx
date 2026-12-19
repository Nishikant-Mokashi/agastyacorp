"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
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

  const isActive = (href: string, children?: { href: string }[]) =>
    pathname === href.split("#")[0] || children?.some((c) => pathname === c.href.split("#")[0]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-md" : "shadow-sm"}`}
    >
      <div className="container-x flex h-24 items-center justify-between">
        <Link href="/" aria-label="Agastya home">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1 rounded-md px-3 py-2 text-[0.9rem] xl:px-4 font-medium transition-colors hover:text-brand ${
                  isActive(item.href, item.children) ? "text-brand" : "text-ink"
                }`}
              >
                {item.label}
                {item.children && (
                  <svg className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
                  </svg>
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full min-w-64 translate-y-2 pt-2 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="overflow-hidden rounded-lg border-t-4 border-brand bg-white py-2 shadow-xl">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className={`block px-5 py-2.5 text-sm transition-colors hover:bg-brand-light hover:text-brand ${
                            pathname === c.href ? "text-brand" : "text-ink"
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" className="btn btn-primary ml-3 !py-2 text-sm">
            Enquire Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="rounded-md p-2 text-brand lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="max-h-[calc(100vh-6rem)] overflow-y-auto border-t bg-white lg:hidden" aria-label="Mobile">
          <ul className="container-x py-3">
            {nav.map((item) => (
              <li key={item.label} className="border-b last:border-0">
                {item.children ? (
                  <>
                    <button
                      className="flex w-full items-center justify-between py-3 font-medium"
                      onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      aria-expanded={expanded === item.label}
                    >
                      {item.label}
                      <span className="text-brand">{expanded === item.label ? "−" : "+"}</span>
                    </button>
                    {expanded === item.label && (
                      <ul className="pb-3 pl-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-2 text-sm text-muted hover:text-brand">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className="block py-3 font-medium">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
