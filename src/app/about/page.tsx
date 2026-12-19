import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import VisionBand from "@/components/VisionBand";
import { about, images, principles, site } from "@/data/site";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" subtitle={`${site.name} — ${site.pillars}`} image={images.banner} />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">
              A principal-led real estate &amp; development platform
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{about.heading}</h2>
            <span className="mt-4 mb-6 inline-block h-1 w-16 rounded-full bg-brand" />
            <p className="leading-relaxed text-muted">{about.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{about.more}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={about.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-brand py-16">
        <div className="container-x text-center text-white">
          <p className="text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">Our Positioning</p>
          <blockquote className="mx-auto mt-4 max-w-4xl text-2xl font-semibold leading-snug md:text-3xl">
            &ldquo;{about.positioning}&rdquo;
          </blockquote>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="Our Business Identity" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <div key={v.title} className="rounded-2xl border border-gray-200 p-7 transition hover:-translate-y-1 hover:border-brand hover:shadow-lg">
                <span className="text-4xl font-bold text-brand/20">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-brand">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading title="Vision. Value. Development." />
          <VisionBand />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="Our Principles" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div key={p} className="flex items-center gap-4 rounded-xl bg-gray-50 px-6 py-5 font-semibold">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-sm text-white">✓</span>
                {p}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/approach" className="btn btn-primary">Our Investment &amp; Development Framework</Link>
          </div>
        </div>
      </section>
    </>
  );
}
