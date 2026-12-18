import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import OfferingsCarousel from "@/components/OfferingsCarousel";
import Counters from "@/components/Counters";
import ParksNetwork from "@/components/ParksNetwork";
import SectorsAccordion from "@/components/SectorsAccordion";
import { SectionHeading } from "@/components/PageBanner";
import { about, impact, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* About */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={about.image} alt="Agastya warehouse" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <span className="absolute bottom-5 left-5 rounded-full bg-brand px-5 py-2 text-xs font-semibold tracking-[0.2em] text-white uppercase">
              {site.tagline}
            </span>
          </div>
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">{about.heading}</h2>
            <span className="mt-4 inline-block h-1 w-16 rounded-full bg-brand" />
            <p className="mt-6 leading-relaxed text-muted">{about.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{about.more}</p>
            <Link href="/about" className="btn btn-outline mt-8">Know More</Link>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="section bg-brand">
        <div className="container-x">
          <SectionHeading
            light
            title="Offerings"
            subtitle="Comprehensive solutions that seamlessly integrate technology, processes and expertise for optimised results"
          />
          <OfferingsCarousel />
        </div>
      </section>

      {/* Counters */}
      <section className="section bg-brand-light">
        <div className="container-x">
          <SectionHeading title="Empowering Businesses" subtitle="Essential indicators of our performance and growth" />
          <Counters />
        </div>
      </section>

      {/* Parks */}
      <section className="section bg-brand-deep">
        <div className="container-x">
          <ParksNetwork />
        </div>
      </section>

      {/* Sectors */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              center={false}
              title="Sectoral Expertise"
              subtitle="We understand the operational needs of every industry we serve, and design facilities that fit them from day one."
            />
            <Link href="/contact" className="btn btn-primary">Discuss Your Requirement</Link>
          </div>
          <SectorsAccordion />
        </div>
      </section>

      {/* Impact */}
      <section className="section bg-gray-50">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold md:text-4xl">{impact.heading}</h2>
            <span className="mt-4 inline-block h-1 w-16 rounded-full bg-brand" />
            <p className="mt-6 leading-relaxed text-muted">{impact.text}</p>
            <Link href="/impact" className="btn btn-outline mt-8">Know More</Link>
          </div>
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-2xl shadow-xl lg:order-2">
            <Image src={impact.image} alt="Sustainable development" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand py-14">
        <div className="container-x flex flex-col items-center justify-between gap-6 text-center text-white md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Looking for warehousing or industrial space?</h2>
            <p className="mt-2 text-white/85">Tell us your requirement — our team will get back to you shortly.</p>
          </div>
          <Link href="/contact#site-visit" className="btn btn-white shrink-0">Book a Site Visit</Link>
        </div>
      </section>
    </>
  );
}
