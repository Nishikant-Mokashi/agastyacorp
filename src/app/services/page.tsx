import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import ServicesGrid from "@/components/ServicesGrid";
import { images, solutions } from "@/data/site";

export const metadata: Metadata = { title: "Services & Business Verticals" };

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Services & Verticals"
        subtitle="Land aggregation to infrastructure — real estate investment and development across industrial and residential sectors"
        image={images.services}
        crumb="Services"
      />

      <section id="services" className="section scroll-mt-32">
        <div className="container-x">
          <SectionHeading title="Our Services" subtitle="End-to-end services for industry, investors, landowners and occupiers" />
          <ServicesGrid />
        </div>
      </section>

      <section id="verticals" className="section scroll-mt-32 bg-gray-50">
        <div className="container-x">
          <SectionHeading
            title="Our Business Verticals"
            subtitle="Two core real estate sectors, supported by strategic investment and development capabilities"
          />
          <div className="space-y-16">
            {solutions.map((s, i) => (
              <div key={s.slug} className="grid items-center gap-10 lg:grid-cols-2">
                <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <span className="text-5xl font-bold text-brand/20">{s.number}</span>
                  <h3 className="mt-1 text-2xl font-bold text-brand md:text-3xl">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/solutions/${s.slug}`} className="btn btn-outline mt-6">Know More</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
