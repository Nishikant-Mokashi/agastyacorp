import Image from "next/image";
import logo from "../../public/logo.png";

/** Circular "Build with Trust • Develop with Vision" seal that slowly rotates around the logo. */
export default function RotatingBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`relative grid h-40 w-40 place-items-center rounded-full bg-white shadow-[0_25px_60px_-20px_rgba(10,26,58,0.5)] ${className}`}>
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full text-navy" aria-hidden>
        <defs>
          <path id="badge-circle" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <text fontSize="13.5" letterSpacing="4.2" fontWeight="600" fill="currentColor">
          <textPath href="#badge-circle">BUILD WITH TRUST • DEVELOP WITH VISION •</textPath>
        </text>
      </svg>
      <Image src={logo} alt="" className="h-[74px] w-auto" />
    </div>
  );
}
