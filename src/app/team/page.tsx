import type { Metadata } from "next";
import Image from "next/image";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { images, site, team } from "@/data/site";

export const metadata: Metadata = { title: "Our Team" };

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Our Team" subtitle="The people behind every Agastya project" image={images.team} />
      <section className="section">
        <div className="container-x">
          <SectionHeading title="Leadership" subtitle="Committed to building with trust" />
          <div className="mx-auto grid max-w-4xl gap-10">
            {team.map((m) => (
              <div key={m.name} className="grid overflow-hidden rounded-2xl border border-gray-200 shadow-sm md:grid-cols-[280px_1fr]">
                <div className="relative aspect-[3/4] bg-brand-light md:aspect-auto md:min-h-[360px]">
                  <Image src={m.photo} alt={m.name} fill sizes="(min-width:768px) 280px, 100vw" className="object-cover object-top" />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-10">
                  <h3 className="text-3xl font-bold">{m.name}</h3>
                  <p className="mt-1 font-medium text-brand">{m.role}, {site.name}</p>
                  <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-muted uppercase">{site.pillars}</p>
                  <p className="mt-5 leading-relaxed text-muted">
                    {m.name} leads {site.name} with a focus on transparent land and industrial real-estate deals in Pune&apos;s
                    Chakan belt, helping businesses and investors grow with confidence.
                  </p>
                  <ul className="mt-6 space-y-2 text-sm">
                    <li>
                      Phone: <a href={`tel:${m.phone.replace(/\s/g, "")}`} className="font-medium text-brand hover:underline">{m.phone}</a>
                    </li>
                    <li>
                      Email: <a href={`mailto:${m.email}`} className="font-medium text-brand hover:underline">{m.email}</a>
                      {" · "}
                      <a href={`mailto:${m.altEmail}`} className="font-medium text-brand hover:underline">{m.altEmail}</a>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
