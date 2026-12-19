import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import VisionBand from "@/components/VisionBand";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import RotatingBadge from "@/components/RotatingBadge";
import CtaBand from "@/components/CtaBand";
import Journey from "@/components/Journey";
import { about, images, principles, site } from "@/data/site";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" subtitle={`${site.name} — ${site.pillars}`} image={images.banner} />

      <section className="section overflow-hidden">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow">A principal-led platform</p>
              <h2 className="mt-6 text-4xl leading-[1.1] text-navy md:text-5xl">{about.heading}</h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-ink/80">{about.intro}</p>
              <p className="mt-5 leading-relaxed text-muted">{about.more}</p>
            </Reveal>
          </div>
          <div className="relative">
            <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src={about.image} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </Reveal>
            <Reveal variant="scale" delay={500} className="absolute -bottom-8 -left-6 hidden sm:block">
              <RotatingBadge />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy-950 py-32 text-center text-white">
        <Parallax src={about.quoteImage} />
        <div className="absolute inset-0 bg-navy-950/80" />
        <Reveal className="container-x relative z-[2]">
          <p className="eyebrow eyebrow-light justify-center">Our Positioning</p>
          <blockquote className="mx-auto mt-8 max-w-4xl font-display text-3xl leading-snug md:text-5xl md:leading-[1.2]">
            &ldquo;{about.positioning}&rdquo;
          </blockquote>
        </Reveal>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Identity" title="Our Business Identity" />
          <div className="grid gap-px overflow-hidden rounded-2xl bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100} variant="fade" className="group relative bg-white p-10 transition-colors duration-500 hover:bg-ivory">
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
                <span className="font-display text-5xl italic text-navy/10">0{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl text-navy">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="section grain relative scroll-mt-28 overflow-hidden bg-navy-950">
        <div className="container-x relative z-[2]">
          <SectionHeading
            light
            eyebrow="Since 2002"
            title="Our journey"
            subtitle="Two decades in Chakan and Pune's industrial real estate market — from land transactions to industrial parks, construction and leasing."
          />
          <Journey />
        </div>
      </section>

      <section className="section grain relative overflow-hidden bg-navy">
        <div className="container-x relative z-[2]">
          <SectionHeading light eyebrow="Our Purpose" title="Vision. Value. Development." />
          <VisionBand dark />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="How We Work" title="Our Principles" />
          <div className="grid gap-px overflow-hidden rounded-2xl bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p} delay={(i % 3) * 100} variant="fade" className="flex items-center gap-5 bg-white px-8 py-7">
                <span className="font-display text-lg italic text-accent">0{i + 1}</span>
                <span className="font-display text-xl text-navy">{p}</span>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/approach" className="btn btn-outline">Our Investment Framework</Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
