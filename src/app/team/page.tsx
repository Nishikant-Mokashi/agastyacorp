import type { Metadata } from "next";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { images, team } from "@/data/site";

export const metadata: Metadata = { title: "Our Team" };

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Our Team" subtitle="The people behind every Agastya project" image={images.team} />
      <section className="section">
        <div className="container-x">
          <SectionHeading title="Leadership" subtitle="Experienced professionals committed to building with trust" />
          <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
            {team.map((m) => (
              <div key={m.email} className="rounded-2xl border border-gray-200 p-8 text-center shadow-sm">
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand text-3xl font-bold text-white">
                  {m.name.charAt(0)}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{m.name}</h3>
                <p className="text-sm text-brand">{m.role}</p>
                <a href={`mailto:${m.email}`} className="mt-3 inline-block text-sm text-muted hover:text-brand">
                  {m.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
