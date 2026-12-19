import type { Metadata } from "next";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import ParksNetwork from "@/components/ParksNetwork";
import Reveal from "@/components/Reveal";
import { images, parks, type Park } from "@/data/site";

export const metadata: Metadata = { title: "Projects" };

function ProjectCard({ p }: { p: Park }) {
  return (
    <Reveal className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-10 transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(10,26,58,0.4)] md:p-12">
      <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
      <div className="flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-accent/40 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-accent uppercase">{p.status}</span>
        <span className="text-xs tracking-wider text-muted uppercase">{p.category}</span>
      </div>
      <h3 className="mt-6 font-display text-3xl text-navy md:text-4xl">{p.name}</h3>
      <p className="mt-2 text-sm text-muted">{p.location}</p>
      <p className="mt-6 font-display text-2xl italic text-accent">{p.area}</p>
      <ul className="mt-8 grid gap-4 border-t border-navy/10 pt-8 text-sm text-ink/80 sm:grid-cols-2">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
            {h}
          </li>
        ))}
      </ul>
      <Link href="/contact#site-visit" className="btn btn-primary mt-10">
        Book a Site Visit
      </Link>
    </Reveal>
  );
}

export default function ProjectsPage() {
  const industrial = parks.filter((p) => p.category === "Industrial");
  const residential = parks.filter((p) => p.category === "Residential");

  return (
    <>
      <PageBanner title="Our Projects" subtitle="Industrial and residential opportunities across Pune" image={images.parks} crumb="Projects" />

      <section className="section grain relative overflow-hidden bg-navy-950">
        <div className="container-x relative z-[2]">
          <ParksNetwork showCta={false} />
        </div>
      </section>

      <section id="industrial" className="section scroll-mt-28">
        <div className="container-x">
          <SectionHeading eyebrow="Industrial" title="Industrial Projects" subtitle="Chakan, Pune — the region's leading auto and engineering manufacturing hub." />
          <div className="mx-auto grid max-w-4xl gap-6">
            {industrial.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section id="residential" className="section scroll-mt-28 bg-ivory">
        <div className="container-x">
          <SectionHeading eyebrow="Residential" title="Residential Projects" subtitle="Residential & mixed-use opportunities in Pune, PCMC and the Alibag–Raigad region." />
          {residential.length > 0 ? (
            <div className="mx-auto grid max-w-4xl gap-6">
              {residential.map((p) => (
                <ProjectCard key={p.name} p={p} />
              ))}
            </div>
          ) : (
            <Reveal className="mx-auto max-w-2xl rounded-2xl border border-accent/30 bg-white p-12 text-center">
              <p className="eyebrow justify-center">Coming Soon</p>
              <h3 className="mt-5 font-display text-3xl text-navy">Under evaluation</h3>
              <p className="mt-4 leading-relaxed text-muted">
                Residential projects are currently under evaluation. Landowners and development partners interested in
                joint development are welcome to get in touch.
              </p>
              <Link href="/contact#site-visit" className="btn btn-outline mt-8">Enquire Now</Link>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
