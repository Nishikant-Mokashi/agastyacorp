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
  "Plots Available": "bg-green-100 text-green-700",
};

export default function ParksPage() {
  return (
    <>
      <PageBanner title="Our Parks" subtitle="Industrial land and parks in Pune's Chakan industrial belt" image={images.parks} />

      <section className="section bg-brand-deep">
        <div className="container-x">
          <ParksNetwork showCta={false} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="Our Presence: Chakan, Pune" subtitle="Pune's leading auto and engineering manufacturing hub" />
          <div className="mx-auto grid max-w-3xl gap-6">
            {parks.map((p) => (
              <div key={p.name} className="flex flex-col rounded-2xl border border-gray-200 p-8 transition hover:border-brand hover:shadow-lg">
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${badge[p.status]}`}>{p.status}</span>
                <h3 className="mt-4 text-2xl font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.location}</p>
                <p className="mt-4 text-2xl font-bold text-brand">{p.area}</p>
                <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link href="/contact#site-visit" className="btn btn-primary mt-7 w-fit">
                  Book a Site Visit
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
