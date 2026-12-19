import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { engageClosing, images, markets, sectors } from "@/data/site";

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
          <SectionHeading title="Geographic Focus" subtitle={markets.intro} />
          <div className="grid gap-8 md:grid-cols-3">
            {markets.regions.map((r) => (
              <div key={r.title} className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                <div className="relative aspect-[4/3]">
                  <Image src={r.image} alt={r.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading title="Who We Engage With" />
          <div className="grid gap-6 sm:grid-cols-2">
            {sectors.map((s, i) => (
              <div key={s.title} className="flex gap-5 rounded-2xl bg-white p-7 shadow-sm">
                <span className="text-4xl font-bold text-brand/20">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-brand">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-12 max-w-3xl text-center text-xl font-semibold leading-snug md:text-2xl">{engageClosing}</p>
          <div className="mt-8 text-center">
            <Link href="/contact#site-visit" className="btn btn-primary">Partner With Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
