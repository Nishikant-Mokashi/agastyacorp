import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import ParksNetwork from "@/components/ParksNetwork";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import PortfolioGrid from "@/components/PortfolioGrid";
import { images, landBankAcres, parks, type Park, type ParkCategory } from "@/data/site";

export const metadata: Metadata = { title: "Projects & Land Bank" };

function ProjectCard({ p, i }: { p: Park; i: number }) {
  return (
    <Reveal delay={(i % 3) * 100} className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(10,26,58,0.45)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={p.image} alt={p.name} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[0.62rem] font-semibold tracking-[0.2em] text-navy uppercase backdrop-blur">
          {p.status}
        </span>
        <p className="absolute bottom-4 left-5 font-display text-2xl italic text-white">{p.area}</p>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl leading-snug text-navy">{p.name}</h3>
        <p className="mt-1 text-sm text-muted">{p.location}</p>
        <ul className="mt-5 space-y-2.5 text-sm text-ink/80">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <Link href="/contact#site-visit" className="link-luxe mt-auto pt-6 text-sm font-semibold text-accent">
          Enquire about this {p.category === "Land Bank" ? "parcel" : "project"} →
        </Link>
      </div>
    </Reveal>
  );
}

const sections: { cat: ParkCategory; id: string; title: string; subtitle: string; bg: string }[] = [
  {
    cat: "Industrial",
    id: "industrial",
    title: "Industrial Projects",
    subtitle: "Industrial parks and plots in Chakan, Pune — the region's leading auto and engineering manufacturing hub.",
    bg: "",
  },
  {
    cat: "Land Bank",
    id: "land-bank",
    title: "Land Bank",
    subtitle: `Over ${landBankAcres} acres of land holdings, plus large parcels in Ranjangaon and Bhiwandi — available for industrial parks, logistics, joint ventures and built-to-suit development.`,
    bg: "bg-ivory",
  },
  {
    cat: "Residential",
    id: "residential",
    title: "Residential & Farmhouse Plotting",
    subtitle: "Residential plotting in Chakan, Mahalunge, Varale, Bhose and Purandar, and farmhouse plots in the Bhor valley — homes for Pune's growing workforce and weekend retreats close to the city.",
    bg: "",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        title="Projects & Land Bank"
        subtitle="Industrial projects, land bank, residential and farmhouse plotting across Pune and the Mumbai Metropolitan Region"
        image={images.parks}
        crumb="Projects"
      />

      <section className="section grain relative overflow-hidden bg-navy-950">
        <div className="container-x relative z-[2]">
          <ParksNetwork showCta={false} />
        </div>
      </section>

      {sections.map((s) => {
        const list = parks.filter((p) => p.category === s.cat);
        return (
          <section key={s.id} id={s.id} className={`section scroll-mt-28 ${s.bg}`}>
            <div className="container-x">
              <SectionHeading eyebrow={s.cat} title={s.title} subtitle={s.subtitle} />
              <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${list.length === 1 ? "mx-auto max-w-md sm:grid-cols-1 lg:grid-cols-1" : ""}`}>
                {list.map((p, i) => (
                  <ProjectCard key={p.name} p={p} i={i} />
                ))}
              </div>
              {s.cat === "Industrial" && (
                <div id="portfolio" className="mt-24 scroll-mt-28">
                  <SectionHeading
                    eyebrow="Portfolio"
                    title="Industrial Project Portfolio"
                    subtitle="Selected industrial facilities across the Chakan belt that we have been associated with — for manufacturers, engineering companies and logistics operators."
                  />
                  <PortfolioGrid />
                </div>
              )}
            </div>
          </section>
        );
      })}

      <CtaBand
        title="Looking for land or an industrial facility?"
        text="Tell us your requirement — size, location and use — and we'll match it from our land bank and projects."
        button="Share Your Requirement"
      />
    </>
  );
}
