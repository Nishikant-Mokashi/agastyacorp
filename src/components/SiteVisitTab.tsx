import Link from "next/link";

export default function SiteVisitTab() {
  return (
    <Link
      href="/contact#site-visit"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 rounded-l-md bg-accent px-2.5 py-4 text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition-colors [writing-mode:vertical-rl] hover:bg-brand md:block"
      style={{ transform: "translateY(-50%) rotate(180deg)", borderRadius: "0 6px 6px 0" }}
    >
      Book a Site Visit
    </Link>
  );
}
