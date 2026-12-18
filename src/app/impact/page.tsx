import type { Metadata } from "next";
import Image from "next/image";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { impact } from "@/data/site";

export const metadata: Metadata = { title: "Our Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageBanner title="Our Impact" subtitle={impact.heading} image={impact.image} />
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} title="Development Without Displacement" />
            <p className="leading-relaxed text-muted">{impact.text}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={impact.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="section bg-brand">
        <div className="container-x">
          <SectionHeading light title="Our ESG Commitments" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impact.pillars.map((p) => (
              <div key={p.title} className="rounded-2xl bg-white/10 p-7 text-white backdrop-blur">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm text-white/85">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
