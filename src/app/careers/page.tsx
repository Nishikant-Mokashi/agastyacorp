import type { Metadata } from "next";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import { images, site } from "@/data/site";

export const metadata: Metadata = { title: "Careers" };

const perks = [
  { title: "Meaningful Work", text: "Build infrastructure that powers India's supply chains." },
  { title: "Growth", text: "Learn across land, engineering, construction and operations." },
  { title: "Culture of Trust", text: "Ownership, transparency and respect in everything we do." },
];

export default function CareersPage() {
  return (
    <>
      <PageBanner title="Careers" subtitle="Build your career with Agastya" image={images.careers} />
      <section className="section">
        <div className="container-x">
          <SectionHeading title="Why Join Us" subtitle="We are always looking for passionate people to build with trust" />
          <div className="grid gap-6 md:grid-cols-3">
            {perks.map((p) => (
              <div key={p.title} className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-lg font-semibold text-brand">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-2xl bg-brand p-10 text-center text-white">
            <h3 className="text-2xl font-bold">Current Openings</h3>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Send your CV and the role you are interested in — we&apos;ll be in touch when a matching position opens.
            </p>
            <a href={`mailto:${site.emails.director}?subject=Career%20Application`} className="btn btn-white mt-6">
              Email Your CV
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
