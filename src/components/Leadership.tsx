import Image from "next/image";
import Link from "next/link";
import { site, team } from "@/data/site";

export default function Leadership() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10">
      {team.map((m) => (
        <div key={m.name} className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-[300px_1fr]">
          <div className="relative aspect-[3/4] bg-brand-light md:aspect-auto md:min-h-[380px]">
            <Image src={m.photo} alt={m.name} fill sizes="(min-width:768px) 300px, 100vw" className="object-cover object-top" />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-10">
            <h3 className="text-3xl font-bold">{m.name}</h3>
            <p className="mt-1 font-medium text-brand">
              {m.role}, {site.name}
            </p>
            <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-muted uppercase">{site.pillars}</p>
            <p className="mt-5 leading-relaxed text-muted">
              {m.name} leads {site.name} with a principal-led approach to real estate — identifying strategic land,
              evaluating development potential and building lasting partnerships with landowners, investors and
              developers across Pune and Maharashtra.
            </p>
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
            <Link href="/contact" className="btn btn-outline mt-7 w-fit">
              Get in Touch
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
