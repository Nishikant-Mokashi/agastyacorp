import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

type Props = { title: string; subtitle?: string; image: string; crumb?: string };

export default function PageBanner({ title, subtitle, image, crumb }: Props) {
  return (
    <section className="grain relative isolate flex min-h-[440px] items-end overflow-hidden bg-navy-950 pb-16 pt-28 text-white md:min-h-[520px]">
      <Image src={image} alt="" fill preload sizes="100vw" className="animate-kenburns object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
      <div className="pointer-events-none absolute inset-6 z-[1] hidden border border-white/10 md:block" />

      <div className="container-x relative z-[2]">
        <p className="animate-fade-up text-[0.7rem] font-semibold tracking-[0.28em] text-white/60 uppercase">
          <Link href="/" className="hover:text-gold">Home</Link>
          <span className="mx-3 text-gold">/</span>
          {crumb ?? title}
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] md:text-7xl">
          <span className="word">
            <span style={{ ["--delay" as string]: "150ms" }}>{title}</span>
          </span>
        </h1>
        <span className="mt-8 block h-px w-24 origin-left bg-gold" style={{ animation: "progress 1.4s cubic-bezier(.22,1,.36,1) .5s both" }} />
        {subtitle && (
          <p className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/80" style={{ ["--delay" as string]: "450ms" }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  light = false,
  center = true,
  className = "",
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`mb-14 md:mb-16 ${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      )}
      <h2 className={`mt-5 text-4xl leading-[1.1] md:text-5xl ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {subtitle && <p className={`mt-6 text-base leading-relaxed md:text-lg ${light ? "text-white/75" : "text-muted"}`}>{subtitle}</p>}
    </Reveal>
  );
}
