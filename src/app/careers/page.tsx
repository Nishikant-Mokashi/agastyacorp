import type { Metadata } from "next";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { images, site } from "@/data/site";

export const metadata: Metadata = { title: "Careers" };

const perks = [
  { title: "Meaningful Work", text: "Help shape industrial and residential real estate across Pune's growth corridors." },
  { title: "Growth", text: "Learn across land strategy, investment evaluation, development and partnerships." },
  { title: "Culture of Trust", text: "Ownership, transparency and respect in everything we do." },
];

export default function CareersPage() {
  return (
    <>
      <PageBanner title="Careers" subtitle={`Build your career with ${site.name}`} image={images.careers} />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Join Us" title="Why join Agastya" subtitle="We are always looking for passionate people who build with trust." />
          <div className="grid gap-px overflow-hidden rounded-2xl bg-navy/10 md:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} variant="fade" className="bg-white p-10">
                <span className="font-display text-5xl italic text-navy/10">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl text-navy">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="grain relative mt-16 overflow-hidden rounded-2xl bg-navy p-12 text-center text-white md:p-16">
            <div className="relative z-[2]">
              <p className="eyebrow eyebrow-light justify-center">Current Openings</p>
              <h3 className="mt-5 font-display text-4xl">Tell us about yourself</h3>
              <p className="mx-auto mt-4 max-w-xl text-white/75">
                Send your CV and the role you are interested in — we&apos;ll be in touch when a matching position opens.
              </p>
              <a href={`mailto:${site.email}?subject=Career%20Application`} className="btn btn-gold mt-8">
                Email Your CV
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
