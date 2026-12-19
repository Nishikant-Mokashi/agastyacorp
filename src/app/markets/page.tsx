import type { Metadata } from "next";
import Image from "next/image";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import SectorsAccordion from "@/components/SectorsAccordion";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { engageClosing, images, markets } from "@/data/site";

export const metadata: Metadata = { title: "Markets & Strategic Relationships" };

export default function MarketsPage() {
  return (
    <>
      <PageBanner
        title="Markets"
        subtitle="Pune and key growth corridors across Maharashtra"
        image={images.markets}
        crumb="Markets & Strategic Relationships"
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Geographic Focus" title="Where we focus" subtitle={markets.intro} />
          <div className="space-y-24">
            {markets.regions.map((r, i) => (
              <div key={r.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <Reveal variant="mask" className={`relative aspect-[16/11] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={r.image} alt={r.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </Reveal>
                <Reveal delay={200}>
                  <span className="font-display text-6xl italic text-navy/10">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-4xl text-navy">{r.title}</h3>
                  <span className="mt-6 block h-px w-16 bg-accent" />
                  <p className="mt-6 text-lg leading-relaxed text-muted">{r.text}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section grain relative overflow-hidden bg-navy">
        <div className="container-x relative z-[2] grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <SectionHeading light center={false} eyebrow="Partnerships" title="Who we engage with" subtitle={engageClosing} />
          <Reveal delay={100}>
            <SectorsAccordion dark />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
