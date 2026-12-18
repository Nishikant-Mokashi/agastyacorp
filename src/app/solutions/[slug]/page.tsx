import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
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

  return (
    <>
      <PageBanner title={s.title} subtitle={s.short} image={s.image} crumb={`Solutions / ${s.title}`} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">Overview</h2>
            <span className="mt-4 inline-block h-1 w-16 rounded-full bg-brand" />
            <p className="mt-6 text-lg leading-relaxed text-muted">{s.description}</p>
            <h3 className="mt-10 text-xl font-semibold text-brand">Key Highlights</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {s.points.map((p) => (
                <div key={p} className="flex gap-3 rounded-xl border border-gray-200 p-5 text-sm">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">✓</span>
                  {p}
                </div>
              ))}
            </div>
          </div>
          <aside className="h-fit space-y-6 lg:sticky lg:top-32">
            <div className="rounded-2xl bg-brand-light p-6">
              <h3 className="mb-4 font-semibold">Our Solutions</h3>
              <ul className="space-y-1">
                {solutions.map((x) => (
                  <li key={x.slug}>
                    <Link
                      href={`/solutions/${x.slug}`}
                      className={`block rounded-lg px-4 py-2.5 text-sm transition ${
                        x.slug === s.slug ? "bg-brand text-white" : "hover:bg-white hover:text-brand"
                      }`}
                    >
                      {x.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-brand p-6 text-white">
              <h3 className="text-lg font-semibold">Have a requirement?</h3>
              <p className="mt-2 text-sm text-white/85">Talk to our team about {s.title.toLowerCase()}.</p>
              <Link href="/contact" className="btn btn-white mt-5 !py-2 text-sm">Enquire Now</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
