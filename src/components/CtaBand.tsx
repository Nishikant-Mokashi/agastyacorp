import Link from "next/link";
import Reveal from "./Reveal";

export default function CtaBand({
  title = "Have an opportunity to discuss?",
  text = "Landowners, investors, developers and corporates — we'd like to hear from you.",
  button = "Partner With Us",
  href = "/contact#site-visit",
}: {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="bg-ivory py-20 md:py-24">
      <Reveal className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl leading-tight text-navy md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-muted">{text}</p>
        </div>
        <Link href={href} className="btn btn-primary shrink-0">{button}</Link>
      </Reveal>
    </section>
  );
}
