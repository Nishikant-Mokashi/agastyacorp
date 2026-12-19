import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { site, team } from "@/data/site";

/** Director profile: heading, then photo, then bio below it. */
export default function Leadership() {
  return (
    <div className="mx-auto max-w-3xl space-y-20">
      {team.map((m) => (
        <article key={m.name}>
          <Reveal className="text-center">
            <p className="eyebrow justify-center">Visionary Leader</p>
            <h2 className="mx-auto mt-5 max-w-2xl text-4xl leading-[1.1] text-navy md:text-5xl">
              Nurturing growth and trust through <span className="italic text-accent">visionary leadership</span>
            </h2>
          </Reveal>

          {/* Photo with offset gold frame */}
          <div className="relative mx-auto mt-14 w-full max-w-md">
            <Reveal variant="fade" delay={200} className="absolute -bottom-5 -right-5 top-5 left-5 rounded-3xl border border-accent/30" />
            <Reveal variant="mask" className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(10,26,58,0.55)]">
              <Image src={m.photo} alt={m.name} fill sizes="(min-width:768px) 448px, 100vw" className="object-cover object-top" />
            </Reveal>
          </div>

          <Reveal className="mt-14">
            <h3 className="font-display text-4xl text-navy">Mr. {m.name}</h3>
            <p className="mt-2 text-xs font-semibold tracking-[0.25em] text-accent uppercase">
              {m.role} · {site.name}
            </p>
            <span className="mt-6 block h-px w-20 bg-accent" />

            {m.bio.map((p, i) => (
              <p key={p.slice(0, 24)} className={`mt-6 leading-relaxed ${i === 0 ? "font-display text-xl text-navy md:text-2xl" : "text-muted"}`}>
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal className="mt-10 rounded-2xl bg-ivory p-8 md:p-10">
            <h4 className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">Areas of focus</h4>
            <ul className="mt-6 grid gap-x-8 gap-y-4 text-sm text-ink/80 sm:grid-cols-2">
              {m.focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-10">
            <blockquote className="border-l-2 border-accent pl-6 font-display text-lg italic leading-relaxed text-navy/85">{m.closing}</blockquote>
            <Link href="/contact#site-visit" className="btn btn-primary mt-10">
              Start a Conversation
            </Link>
          </Reveal>
        </article>
      ))}
    </div>
  );
}
