import type { Metadata } from "next";
import PageBanner, { SectionHeading } from "@/components/PageBanner";
import Leadership from "@/components/Leadership";
import { images } from "@/data/site";

export const metadata: Metadata = { title: "Our Leadership" };

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Our Leadership" subtitle="People at the helm of Agastya Corp" image={images.team} />
      <section className="section">
        <div className="container-x">
          <SectionHeading title="Leadership" subtitle="Committed to building with trust and developing with vision" />
          <Leadership />
        </div>
      </section>
    </>
  );
}
