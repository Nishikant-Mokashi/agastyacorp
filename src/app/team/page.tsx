import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Leadership from "@/components/Leadership";
import CtaBand from "@/components/CtaBand";
import { images } from "@/data/site";

export const metadata: Metadata = { title: "Our Leadership" };

export default function TeamPage() {
  return (
    <>
      <PageBanner title="Our Leadership" subtitle="People at the helm of Agastya Corp" image={images.team} />
      <section className="section">
        <div className="container-x">
          <Leadership />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
