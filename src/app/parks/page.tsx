import type { Metadata } from "next";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import ParksNetwork from "@/components/ParksNetwork";
import { images, parks } from "@/data/site";

export const metadata: Metadata = { title: "Our Parks" };

const badge: Record<string, string> = {
  Operational: "bg-green-100 text-green-700",
  "Under Development": "bg-amber-100 text-amber-700",
  Upcoming: "bg-brand-light text-brand",
};

export default function ParksPage() {
  return (
    <>
      <PageBanner title="Our Parks" subtitle="Strategically located Grade A logistics and industrial parks" image={images.parks} />

      <section className="section bg-brand-deep">
        <div className="container-x">
          <ParksNetwork showCta={false} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="All Locations" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {parks.map((p) => (
              <div key={p.name} className="flex flex-col rounded-2xl border border-gray-200 p-6 transition hover:border-brand hover:shadow-lg">
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${badge[p.status]}`}>{p.status}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.state}</p>
                <p className="mt-4 text-2xl font-bold text-brand">{p.area}</p>
                <Link href="/contact#site-visit" className="mt-auto pt-5 text-sm font-medium text-brand hover:underline">
                  Book a site visit →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
