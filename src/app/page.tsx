import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import OfferingsCarousel from "@/components/OfferingsCarousel";
import Counters from "@/components/Counters";
import ParksNetwork from "@/components/ParksNetwork";
import SectorsAccordion from "@/components/SectorsAccordion";
import ServicesGrid from "@/components/ServicesGrid";
import Leadership from "@/components/Leadership";
import VisionBand from "@/components/VisionBand";
import { SectionHeading } from "@/components/PageBanner";
import { about, engageClosing, markets, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Who We Are */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={about.image} alt="Agastya Corp" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <span className="absolute bottom-5 left-5 rounded-full bg-brand px-5 py-2 text-xs font-semibold tracking-[0.2em] text-white uppercase">
              {site.tagline}
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">{site.sectorsLine}</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">{about.heading}</h2>
            <span className="mt-4 inline-block h-1 w-16 rounded-full bg-brand" />
            <p className="mt-6 leading-relaxed text-muted">{about.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{about.more}</p>
            <Link href="/about" className="btn btn-outline mt-8">Know More</Link>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading
            title="Our Services"
            subtitle="From land to infrastructure — end-to-end real estate services for industry, investors and occupiers"
          />
          <ServicesGrid />
        </div>
      </section>

      {/* Business Verticals */}
      <section className="section bg-brand">
        <div className="container-x">
          <SectionHeading
            light
            title="Our Business Verticals"
            subtitle="Two core real estate sectors, supported by strategic investment and development capabilities"
          />
          <OfferingsCarousel />
        </div>
      </section>

      {/* Positioning + counters */}
      <section className="section">
        <div className="container-x">
          <blockquote className="mx-auto mb-14 max-w-4xl text-center text-2xl font-semibold leading-snug text-ink md:text-3xl">
            &ldquo;{about.positioning}&rdquo;
          </blockquote>
          <Counters />
        </div>
      </section>

      {/* Projects map */}
      <section className="section bg-brand-deep">
        <div className="container-x">
          <ParksNetwork />
        </div>
      </section>

      {/* Geographic focus */}
      <section className="section">
        <div className="container-x">
          <SectionHeading title="Geographic Focus" subtitle={markets.intro} />
          <div className="grid gap-6 md:grid-cols-3">
            {markets.regions.map((r) => (
              <Link key={r.title} href="/markets" className="group relative block aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                <Image src={r.image} alt={r.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="text-xl font-bold">{r.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{r.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who we engage with */}
      <section className="section bg-gray-50">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading center={false} title="Who We Engage With" subtitle={engageClosing} />
            <Link href="/contact#site-visit" className="btn btn-primary">Partner With Us</Link>
          </div>
          <SectorsAccordion />
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="container-x">
          <SectionHeading title="Our Leadership" subtitle="People at the helm of Agastya Corp" />
          <Leadership />
        </div>
      </section>

      {/* Vision / Mission / Commitment */}
      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading title="Vision. Value. Development." />
          <VisionBand />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand py-14">
        <div className="container-x flex flex-col items-center justify-between gap-6 text-center text-white md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Let&apos;s Build the Future Together</h2>
            <p className="mt-2 text-white/85">
              We welcome acquisition mandates, strategic partnerships and collaborations with Indian and international investors.
            </p>
          </div>
          <Link href="/contact#site-visit" className="btn btn-white shrink-0">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
