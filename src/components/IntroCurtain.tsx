import Image from "next/image";
import mark from "../../public/logo.png";
import { site } from "@/data/site";

/** Brief branded reveal on the first page load of a session (pure CSS; skipped via a pre-paint script). */
export default function IntroCurtain() {
  return (
    <div className="intro-curtain" aria-hidden>
      <div className="flex flex-col items-center text-center">
        <div className="intro-mark rounded-full bg-white p-4 shadow-2xl">
          <Image src={mark} alt="" className="h-28 w-auto" preload />
        </div>
        <span className="intro-line mt-8 block h-px w-48 bg-gold" />
        <p className="intro-text mt-5 font-display text-lg italic text-white/90">{site.motto}</p>
      </div>
    </div>
  );
}
