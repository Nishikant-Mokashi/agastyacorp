import type { Metadata } from "next";
import Image from "next/image";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import Counters from "@/components/Counters";
import { about, images, site } from "@/data/site";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" subtitle={`${site.name} — ${site.tagline}`} image={images.banner} />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} title="Who We Are" />
            <p className="leading-relaxed text-muted">{about.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{about.more}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={about.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-brand-light">
        <div className="container-x grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-md">
            <h3 className="text-2xl font-bold text-brand">Our Vision</h3>
            <p className="mt-4 leading-relaxed text-muted">
              To be India&apos;s most trusted developer of industrial and logistics infrastructure — known for quality, transparency and timely delivery.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-md">
            <h3 className="text-2xl font-bold text-brand">Our Mission</h3>
            <p className="mt-4 leading-relaxed text-muted">
              To deliver Grade A, future-ready spaces that help our partners scale, while building lasting value for communities and the environment.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading title="Our Values" subtitle="The principles behind every square foot we build" />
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
          <Counters />
        </div>
      </section>
    </>
  );
}
