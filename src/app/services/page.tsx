import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { images, solutions } from "@/data/site";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Solutions"
        subtitle="Integrated industrial and logistics real-estate solutions — from land to keys"
        image={images.services}
      />
      <section className="section">
        <div className="container-x">
          <SectionHeading title="What We Offer" subtitle="One accountable partner across the entire lifecycle of your facility" />
          <div className="space-y-16">
            {solutions.map((s, i) => (
              <div key={s.slug} className="grid items-center gap-10 lg:grid-cols-2">
                <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl shadow-lg ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-brand md:text-3xl">{s.title}</h3>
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
