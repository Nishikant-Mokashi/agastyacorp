import Image from "next/image";
import logo from "../../public/logo.png";

type Props = { className?: string; light?: boolean };

/** Official Agastya logo: circle mark with "Build with Trust" below it. */
export default function Logo({ className = "h-[84px] w-auto", light = false }: Props) {
  const img = <Image src={logo} alt="Agastya – Build with Trust" className={className} preload />;
  // On dark backgrounds, sit the logo on a white tile so the blue tagline stays legible.
  return light ? <span className="inline-block rounded-xl bg-white p-3">{img}</span> : img;
}
