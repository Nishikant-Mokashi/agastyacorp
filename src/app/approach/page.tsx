import type { Metadata } from "next";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import FrameworkTimeline from "@/components/FrameworkTimeline";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { disclaimer, images, principles } from "@/data/site";

export const metadata: Metadata = { title: "Our Approach" };

export default function ApproachPage() {
  return (
    <>
      <PageBanner
        title="Our Approach"
        subtitle="Evaluating every opportunity with a clear commercial and development lens"
        image={images.approach}
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Framework" title="Investment & Development Framework" subtitle="Five disciplined steps from thesis to execution." />
          <div className="mt-6">
            <FrameworkTimeline />
          </div>
        </div>
      </section>

      <section className="section grain relative overflow-hidden bg-navy">
        <div className="container-x relative z-[2]">
          <SectionHeading light eyebrow="How We Work" title="Our Principles" />
          <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p} delay={(i % 3) * 100} variant="fade" className="flex items-center gap-5 bg-navy px-8 py-8">
                <span className="font-display text-lg italic text-gold">0{i + 1}</span>
                <span className="font-display text-xl text-white">{p}</span>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-14 max-w-3xl border-t border-white/10 pt-8 text-center text-sm leading-relaxed text-white/60">
            {disclaimer}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
