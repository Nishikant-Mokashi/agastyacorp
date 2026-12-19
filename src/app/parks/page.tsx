import type { Metadata } from "next";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import ParksNetwork from "@/components/ParksNetwork";
import { images, parks, type Park } from "@/data/site";

export const metadata: Metadata = { title: "Projects" };

const badge: Record<Park["status"], string> = {
  Operational: "bg-green-100 text-green-700",
  "Under Development": "bg-amber-100 text-amber-700",
  Upcoming: "bg-brand-light text-brand",
  "Plots Available": "bg-green-100 text-green-700",
};

function ProjectCard({ p }: { p: Park }) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 p-8 transition hover:border-brand hover:shadow-lg">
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
  );
}

export default function ProjectsPage() {
  const industrial = parks.filter((p) => p.category === "Industrial");
  const residential = parks.filter((p) => p.category === "Residential");

  return (
    <>
      <PageBanner title="Our Projects" subtitle="Industrial and residential opportunities across Pune" image={images.parks} crumb="Projects" />

      <section className="section bg-brand-deep">
        <div className="container-x">
          <ParksNetwork showCta={false} />
        </div>
      </section>

      <section id="industrial" className="section scroll-mt-32">
        <div className="container-x">
          <SectionHeading title="Industrial Projects" subtitle="Chakan, Pune — the region's leading auto and engineering manufacturing hub" />
          <div className="mx-auto grid max-w-3xl gap-6">
            {industrial.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="residential" className="section scroll-mt-32 bg-gray-50">
        <div className="container-x">
          <SectionHeading title="Residential Projects" subtitle="Residential & mixed-use opportunities in Pune, PCMC and the Alibag–Raigad region" />
          {residential.length > 0 ? (
            <div className="mx-auto grid max-w-3xl gap-6">
              {residential.map((p) => (
                <ProjectCard key={p.name} p={p} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-brand/40 bg-white p-10 text-center">
              <h3 className="text-xl font-semibold text-brand">Coming Soon</h3>
              <p className="mt-3 text-muted">
                Residential projects are currently under evaluation. Landowners and development partners interested in
                joint development are welcome to get in touch.
              </p>
              <Link href="/contact#site-visit" className="btn btn-outline mt-6">Enquire Now</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
