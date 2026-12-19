import type { Metadata } from "next";
import Image from "next/image";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { impact } from "@/data/site";

export const metadata: Metadata = { title: "Our Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageBanner title="Our Impact" subtitle={impact.heading} image={impact.image} />
      <section className="section">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading center={false} eyebrow="Responsibility" title="Development without displacement" />
            <Reveal delay={150}>
              <p className="text-lg leading-relaxed text-muted">{impact.text}</p>
            </Reveal>
          </div>
          <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src={impact.image} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="section grain relative overflow-hidden bg-navy">
        <div className="container-x relative z-[2]">
          <SectionHeading light eyebrow="Commitments" title="Our ESG commitments" />
          <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {impact.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} variant="fade" className="bg-navy p-10">
                <span className="font-display text-lg italic text-gold">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl text-white">{p.title}</h3>
                <span className="mt-5 block h-px w-10 bg-gold" />
                <p className="mt-5 text-sm leading-relaxed text-white/70">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
