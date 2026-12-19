import type { Metadata } from "next";
import Link from "next/link";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { disclaimer, framework, images, principles } from "@/data/site";

export const metadata: Metadata = { title: "Our Approach" };

export default function ApproachPage() {
  return (
    <>
      <PageBanner
        title="Our Approach"
        subtitle="Evaluating every opportunity with a clear commercial and development lens"
        image={images.approach}
      />

      <section className="section">
        <div className="container-x">
          <SectionHeading title="Investment & Development Framework" subtitle="Five disciplined steps from thesis to execution" />
          <ol className="relative mx-auto max-w-4xl">
            {framework.map((f, i) => (
              <li key={f.step} className="relative flex gap-6 pb-10 last:pb-0">
                {i < framework.length - 1 && <span className="absolute left-7 top-14 bottom-0 w-px bg-brand/25" aria-hidden />}
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand text-lg font-bold text-white shadow-lg">
                  {f.step}
                </span>
                <div className="flex-1 rounded-2xl border border-gray-200 p-6 transition hover:border-brand hover:shadow-md">
                  <h3 className="text-xl font-semibold text-brand">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-brand">
        <div className="container-x">
          <SectionHeading light title="Our Principles" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div key={p} className="rounded-xl bg-white/10 px-6 py-5 font-semibold text-white backdrop-blur">
                {p}
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-white/75">{disclaimer}</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container-x text-center">
          <h2 className="text-2xl font-bold">Have an opportunity to discuss?</h2>
          <p className="mt-2 text-muted">Landowners, investors, developers and corporates — we&apos;d like to hear from you.</p>
          <Link href="/contact#site-visit" className="btn btn-primary mt-6">Partner With Us</Link>
        </div>
      </section>
    </>
  );
}
