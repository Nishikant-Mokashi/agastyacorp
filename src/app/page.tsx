import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import Marquee from "@/components/Marquee";
import Counters from "@/components/Counters";
import ParksNetwork from "@/components/ParksNetwork";
import SectorsAccordion from "@/components/SectorsAccordion";
import ServicesGrid from "@/components/ServicesGrid";
import Leadership from "@/components/Leadership";
import VisionBand from "@/components/VisionBand";
import VerticalsShowcase from "@/components/VerticalsShowcase";
import FrameworkTimeline from "@/components/FrameworkTimeline";
import RotatingBadge from "@/components/RotatingBadge";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import PortfolioGrid from "@/components/PortfolioGrid";
import { SectionHeading } from "@/components/PageBanner";
import { about, engageClosing, markets, principles, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Marquee />

      {/* ── Who We Are: editorial composition ── */}
      <section className="section overflow-hidden">
        <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div className="relative pb-16 pr-10 sm:pr-24">
            <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src={about.image} alt="Planning and development at Agastya Corp" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
            </Reveal>
            <Reveal
              variant="mask"
              delay={350}
              className="absolute bottom-0 right-0 aspect-square w-[48%] overflow-hidden rounded-2xl border-[6px] border-white shadow-2xl"
            >
              <Image src={about.imageAlt} alt="" fill sizes="25vw" className="object-cover" />
            </Reveal>
            <Reveal variant="scale" delay={700} className="absolute -left-4 top-10 hidden sm:block">
              <RotatingBadge className="h-36 w-36" />
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="eyebrow">{about.heading}</p>
              <h2 className="mt-6 text-4xl leading-[1.1] text-navy md:text-[3.4rem]">
                An investment-led enterprise, built on <span className="italic text-accent">trust</span>.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 text-lg leading-relaxed text-ink/80">{about.intro}</p>
              <p className="mt-5 leading-relaxed text-muted">{about.more}</p>
            </Reveal>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl bg-navy/10 sm:grid-cols-2">
              {about.values.map((v, i) => (
                <Reveal key={v.title} delay={200 + i * 80} variant="fade" className="bg-white p-6">
                  <p className="font-display text-xl text-navy">{v.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={300}>
              <Link href="/about" className="btn btn-primary mt-10">Discover Our Story</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="section bg-ivory">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              center={false}
              className="!mb-0"
              eyebrow="What We Do"
              title="End-to-end real estate services"
              subtitle="From land to infrastructure — for industry, investors and occupiers."
            />
            <Reveal delay={200}>
              <Link href="/services" className="btn btn-outline shrink-0">All Services</Link>
            </Reveal>
          </div>
          <div className="mt-14">
            <ServicesGrid />
          </div>
        </div>
      </section>

      {/* ── Business verticals (interactive) ── */}
      <section className="section grain relative overflow-hidden bg-navy">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand/40 blur-[140px]" aria-hidden />
        <div className="container-x relative z-[2]">
          <SectionHeading
            light
            center={false}
            eyebrow="Business Verticals"
            title="Two core sectors. Four ways we create value."
            subtitle="Industrial and residential real estate, supported by strategic investment and development capabilities."
          />
          <VerticalsShowcase />
        </div>
      </section>

      {/* ── Positioning statement over parallax image + counters ── */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-32 text-white md:py-44">
        <Parallax src={about.quoteImage} />
        <div className="absolute inset-0 bg-navy-950/80" />
        <div className="container-x relative z-[2] text-center">
          <Reveal>
            <span className="font-display text-7xl leading-none text-gold">&ldquo;</span>
            <blockquote className="mx-auto mt-2 max-w-4xl font-display text-3xl leading-snug md:text-5xl md:leading-[1.2]">
              {about.positioning}
            </blockquote>
            <p className="mt-8 text-xs font-semibold tracking-[0.3em] text-gold uppercase">{site.name} · Positioning</p>
          </Reveal>
          <Reveal delay={200} className="mx-auto mt-20 max-w-5xl border-t border-white/10 pt-10">
            <Counters dark />
          </Reveal>
        </div>
      </section>

      {/* ── Framework ── */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              center={false}
              className="!mb-0"
              eyebrow="Our Approach"
              title="A disciplined investment & development framework"
            />
            <Reveal delay={200}>
              <Link href="/approach" className="btn btn-outline shrink-0">Our Approach</Link>
            </Reveal>
          </div>
          <div className="mt-20">
            <FrameworkTimeline />
          </div>
          <Reveal className="mt-20 flex flex-wrap justify-center gap-3">
            {principles.map((p) => (
              <span key={p} className="rounded-full border border-navy/15 px-5 py-2.5 text-sm text-navy/80 transition-colors hover:border-accent hover:bg-ivory">
                {p}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Projects ── */}
      <section className="section grain relative overflow-hidden bg-navy-950">
        <div className="container-x relative z-[2]">
          <ParksNetwork />
        </div>
      </section>

      {/* ── Industrial project portfolio ── */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              center={false}
              className="!mb-0"
              eyebrow="Portfolio"
              title="Industrial projects in the Chakan belt"
              subtitle="Selected facilities for manufacturers, engineering companies and logistics operators."
            />
            <Reveal delay={200}>
              <Link href="/parks#portfolio" className="btn btn-outline shrink-0">View Portfolio</Link>
            </Reveal>
          </div>
          <div className="mt-14">
            <PortfolioGrid limit={6} />
          </div>
        </div>
      </section>

      {/* ── Geographic focus ── */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Geographic Focus" title="Where we focus" subtitle={markets.intro} />
          <div className="grid gap-6 md:grid-cols-3">
            {markets.regions.map((r, i) => (
              <Reveal key={r.title} delay={i * 120}>
                <Link href="/markets" className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={r.image}
                    alt={r.title}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent transition-opacity duration-500" />
                  <span className="absolute left-6 top-6 font-display text-lg italic text-gold">0{i + 1}</span>
                  <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                    <h3 className="font-display text-3xl">{r.title}</h3>
                    <span className="mt-4 block h-px w-10 bg-gold transition-all duration-500 group-hover:w-24" />
                    <p className="mt-4 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 max-md:max-h-24 max-md:opacity-100">
                      {r.text}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who we engage with ── */}
      <section className="section bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading center={false} eyebrow="Partnerships" title="Who we engage with" subtitle={engageClosing} />
            <Reveal delay={150}>
              <Link href="/contact#site-visit" className="btn btn-primary">Partner With Us</Link>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <SectorsAccordion />
          </Reveal>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="section">
        <div className="container-x">
          <Leadership />
        </div>
      </section>

      {/* ── Vision / Mission / Commitment ── */}
      <section className="section grain relative overflow-hidden bg-navy">
        <div className="container-x relative z-[2]">
          <SectionHeading light eyebrow="Our Purpose" title="Vision. Value. Development." />
          <VisionBand dark />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-32 text-white md:py-40">
        <Parallax src={about.ctaImage} strength={0.12} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-navy-950/40" />
        <div className="container-x relative z-[2] grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="eyebrow eyebrow-light">Work With Us</p>
            <h2 className="mt-6 text-5xl leading-[1.05] md:text-7xl">
              Let&apos;s build the <span className="italic text-gold-light">future</span> together.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
              We welcome acquisition mandates, strategic partnerships and collaborations with Indian and international investors.
            </p>
          </Reveal>
          <Reveal delay={200} className="flex flex-wrap gap-4 lg:justify-end">
            <Link href="/contact#site-visit" className="btn btn-gold">Start a Conversation</Link>
            <a href={`mailto:${site.email}`} className="btn btn-ghost">Email Us</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
