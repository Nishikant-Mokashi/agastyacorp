import Image from "next/image";
import Link from "next/link";

type Props = { title: string; subtitle?: string; image: string; crumb?: string };

export default function PageBanner({ title, subtitle, image, crumb }: Props) {
  return (
    <section className="relative flex h-[340px] items-center overflow-hidden">
      <Image src={image} alt="" fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/90 via-brand/70 to-brand/30" />
      <div className="container-x relative text-white">
        <p className="mb-3 text-sm text-white/80">
          <Link href="/" className="hover:text-white">Home</Link> <span className="mx-1">/</span> {crumb ?? title}
        </p>
        <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/90">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  light = false,
  center = true,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? "mx-auto max-w-3xl text-center" : ""}`}>
      <h2 className={`text-3xl font-bold md:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      <span className={`mt-4 inline-block h-1 w-16 rounded-full ${light ? "bg-white" : "bg-brand"}`} />
      {subtitle && <p className={`mt-4 ${light ? "text-white/85" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}
