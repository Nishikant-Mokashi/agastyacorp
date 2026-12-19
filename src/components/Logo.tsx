import Image from "next/image";
import logo from "../../public/logo.png";

type Props = { className?: string; light?: boolean };

const words = ["Land", "Investment", "Growth"];

/** Official Agastya logo with "Land • Investment • Growth" stacked on its right, as on the business card. */
export default function Logo({ className = "h-[84px] w-auto", light = false }: Props) {
  const img = <Image src={logo} alt="Agastya – Build with Trust" className={className} preload />;

  return (
    <span className="flex items-center gap-3">
      {/* On dark backgrounds, sit the logo on a white tile so the blue tagline stays legible. */}
      {light ? <span className="inline-block rounded-xl bg-white p-3">{img}</span> : img}
      <span className={`self-stretch w-px my-2 ${light ? "bg-white/40" : "bg-brand/30"}`} aria-hidden />
      <span
        className={`flex flex-col justify-center gap-1 text-[0.68rem] font-semibold leading-none tracking-[0.22em] uppercase ${
          light ? "text-white" : "text-brand"
        }`}
      >
        {words.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </span>
    </span>
  );
}
