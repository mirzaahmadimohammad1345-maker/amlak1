import { Link } from "react-router-dom";

/** The Horizon architectural mark: three ascending forms with roof lines. */
export function Mark({ className = "h-7 w-7" }) {
  return (
    <svg
      viewBox="0 0 30 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 25.5V12.5l6-3.5v16.5" />
      <path d="M12.5 25.5V5.5l6 3.5v16.5" />
      <path d="M22 25.5V15.5l5 3v7" />
    </svg>
  );
}

export default function Logo({ tone = "light", className = "", onClick }) {
  const text = tone === "light" ? "text-white" : "text-navy";
  const sub = tone === "light" ? "text-white/60" : "text-navy/50";

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="Horizon Properties — home"
    >
      <Mark className="h-7 w-7 shrink-0 text-champagne transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[15px] font-bold tracking-[0.16em] ${text}`}>
          HORIZON
        </span>
        <span className={`mt-1 text-[8.5px] font-medium tracking-[0.34em] ${sub}`}>
          PROPERTIES
        </span>
      </span>
    </Link>
  );
}
