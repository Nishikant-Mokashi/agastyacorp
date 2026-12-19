import Image from "next/image";
import Link from "next/link";
import { site, team } from "@/data/site";

export default function Leadership() {
  return (
    <div className="mx-auto max-w-3xl space-y-16">
      {team.map((m) => (
        <article key={m.name}>
          <div className="text-center">
            <p className="text-2xl font-semibold text-accent md:text-3xl">Visionary Leader</p>
            <p className="mx-auto mt-2 max-w-xl text-lg font-medium text-ink">
              Nurturing Growth and Trust Through Visionary Leadership
            </p>
          </div>

          <div className="relative mx-auto mt-8 aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-xl">
            <Image src={m.photo} alt={m.name} fill sizes="(min-width:768px) 448px, 100vw" className="object-cover object-top" />
          </div>

          <div className="mt-8">
            <h3 className="text-2xl font-bold md:text-3xl">Mr. {m.name}</h3>
            <p className="mt-1 font-medium text-brand">
              {m.role}, {site.name}
            </p>

            {m.bio.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-muted">
                {p}
              </p>
            ))}

            <h4 className="mt-6 font-semibold text-ink">Areas of focus</h4>
            <ul className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
              {m.focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  {f}
                </li>
              ))}
            </ul>

            <p className="mt-6 leading-relaxed text-muted">{m.closing}</p>

            <ul className="mt-6 space-y-2 text-sm">
              <li>
                Phone:{" "}
                <a href={`tel:${m.phone.replace(/\s/g, "")}`} className="font-medium text-brand hover:underline">
                  {m.phone}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={`mailto:${m.email}`} className="font-medium text-brand hover:underline">
                  {m.email}
                </a>
                {" · "}
                <a href={`mailto:${m.altEmail}`} className="font-medium text-brand hover:underline">
                  {m.altEmail}
                </a>
              </li>
            </ul>
            <Link href="/contact#site-visit" className="btn btn-primary mt-7">
              Enquire Now
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
