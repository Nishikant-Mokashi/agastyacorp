import Link from "next/link";

export default function SiteVisitTab() {
  return (
    <Link
      href="/contact#site-visit"
      className="fixed right-0 top-1/2 z-40 hidden rounded-r-md bg-brand px-2.5 py-5 text-[0.65rem] font-bold tracking-[0.25em] text-white uppercase shadow-lg transition-colors [writing-mode:vertical-rl] hover:bg-navy md:block"
      style={{ transform: "translateY(-50%) rotate(180deg)" }}
    >
      Book a Site Visit
    </Link>
  );
}
