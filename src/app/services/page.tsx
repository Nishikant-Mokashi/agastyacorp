import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import ServicesGrid from "@/components/ServicesGrid";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { capabilities, construction, images, solutions } from "@/data/site";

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

      <section id="services" className="section scroll-mt-28">
        <div className="container-x">
          <SectionHeading eyebrow="What We Do" title="Our Services" subtitle="End-to-end services for industry, investors, landowners and occupiers." />
          <ServicesGrid />
        </div>
      </section>

      <section id="capabilities" className="section grain relative scroll-mt-28 overflow-hidden bg-navy">
        <div className="container-x relative z-[2] grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading light center={false} eyebrow="Capabilities" title="What we bring to every project" />
            <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/10">
              {capabilities.map((c, i) => (
                <Reveal as="li" key={c} delay={i * 60} variant="fade" className="flex items-center gap-5 bg-navy px-6 py-5">
                  <span className="font-display text-sm italic text-gold">0{i + 1}</span>
                  <span className="text-white/85">{c}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:pt-24">
            <Reveal variant="mask" className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src={images.services} alt="Construction site" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal delay={150} className="mt-10">
              <p className="eyebrow eyebrow-light">In-house Execution</p>
              <h3 className="mt-4 font-display text-3xl text-white md:text-4xl">{construction.title}</h3>
              <p className="mt-5 leading-relaxed text-white/70">{construction.text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="verticals" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Business Verticals"
            title="Our Business Verticals"
            subtitle="Two core real estate sectors, supported by strategic investment and development capabilities."
          />
          <div className="space-y-28">
            {solutions.map((s, i) => (
              <div key={s.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal variant="mask" className={`relative aspect-[16/11] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </Reveal>
                <Reveal delay={200}>
                  <span className="font-display text-6xl italic text-navy/10">{s.number}</span>
                  <h3 className="mt-2 font-display text-4xl text-navy">{s.title}</h3>
                  <span className="mt-6 block h-px w-16 bg-accent" />
                  <p className="mt-6 leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-6 grid gap-3 text-sm text-ink/80 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/solutions/${s.slug}`} className="btn btn-outline mt-8">Discover More</Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
