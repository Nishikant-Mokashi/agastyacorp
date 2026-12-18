type Props = { className?: string; withTagline?: boolean; light?: boolean };

/** Agastya mark: blue disc, wordmark and an upward arrow swoosh. */
export function LogoMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Agastya logo">
      <circle cx="50" cy="50" r="50" fill="#0a3aa0" />
      <text
        x="50"
        y="47"
        textAnchor="middle"
        fill="#fff"
        fontFamily="var(--font-poppins), Arial, sans-serif"
        fontWeight="700"
        fontSize="15.5"
        letterSpacing="0.5"
      >
        AGASTYA
      </text>
      <path d="M5 54 Q45 74 90 52" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M78 51 L95 46 L88 62 L86.5 54.5 Z" fill="#fff" />
    </svg>
  );
}

export default function Logo({ className = "", withTagline = true, light = false }: Props) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className="h-12 w-12 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`text-xl font-bold tracking-[0.18em] ${light ? "text-white" : "text-brand"}`}>
          AGASTYA
        </span>
        {withTagline && (
          <span
            className={`mt-1 text-[0.6rem] font-medium tracking-[0.28em] uppercase ${
              light ? "text-white/80" : "text-accent"
            }`}
          >
            Build with Trust
          </span>
        )}
      </span>
    </span>
  );
}
