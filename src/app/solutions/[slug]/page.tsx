import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { solutions } from "@/data/site";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return { title: s?.title ?? "Solutions", description: s?.short };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const idx = solutions.findIndex((x) => x.slug === s.slug);
  const next = solutions[(idx + 1) % solutions.length];

  return (
    <>
      <PageBanner title={s.title} subtitle={s.short} image={s.image} crumb={`Verticals / ${s.title}`} />

      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Vertical {s.number}</p>
              <h2 className="mt-5 text-4xl text-navy md:text-5xl">Overview</h2>
              <p className="mt-8 font-display text-2xl leading-snug text-navy/90">{s.description}</p>
            </Reveal>
            <Reveal delay={100} className="mt-14">
              <h3 className="text-[0.68rem] font-semibold tracking-[0.25em] text-accent uppercase">Key Highlights</h3>
              <div className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-navy/10 sm:grid-cols-2">
                {s.points.map((p, i) => (
                  <div key={p} className="flex gap-4 bg-white p-7">
                    <span className="font-display italic text-accent">0{i + 1}</span>
                    <span className="text-ink/85">{p}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="h-fit space-y-6 lg:sticky lg:top-28">
            <Reveal className="rounded-2xl bg-ivory p-8">
              <h3 className="text-[0.68rem] font-semibold tracking-[0.25em] text-accent uppercase">Business Verticals</h3>
              <ul className="mt-5 space-y-1">
                {solutions.map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={`/solutions/${x.slug}`}
                      className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm transition ${
                        x.slug === s.slug ? "bg-navy text-white" : "text-ink/80 hover:bg-white hover:text-navy"
                      }`}
                    >
                      {x.title}
                      <span className={x.slug === s.slug ? "text-gold" : "text-navy/30"}>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="grain relative overflow-hidden rounded-2xl bg-navy p-8 text-white">
              <div className="relative z-[2]">
                <h3 className="font-display text-2xl">Have a requirement?</h3>
                <p className="mt-3 text-sm text-white/70">Talk to our team about {s.title.toLowerCase()}.</p>
                <Link href="/contact#site-visit" className="btn btn-gold mt-6">Enquire Now</Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Next vertical teaser */}
      <Link href={`/solutions/${next.slug}`} className="group relative block overflow-hidden bg-navy-950 py-24 text-white">
        <Image src={next.image} alt="" fill sizes="100vw" className="object-cover opacity-30 transition-all duration-[1400ms] group-hover:scale-105 group-hover:opacity-45" />
        <div className="container-x relative flex items-center justify-between gap-6">
          <div>
            <p className="eyebrow eyebrow-light">Next Vertical</p>
            <p className="mt-4 font-display text-4xl md:text-6xl">{next.title}</p>
          </div>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-gold text-2xl text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-navy">→</span>
        </div>
      </Link>

      <CtaBand />
    </>
  );
}
