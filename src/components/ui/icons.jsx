const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

export function ArrowRight({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M20 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowUpLeft({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M17 17 7 7" />
      <path d="M16 7H7v9" />
    </svg>
  );
}

export function Phone({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M6.5 3.5h2.2l1.5 3.6-1.9 1.4a12.4 12.4 0 0 0 5.3 5.3l1.4-1.9 3.6 1.5v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function MapPin({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M12 21s6.5-5.4 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.3" r="2.4" />
    </svg>
  );
}

export function Bed({ className = "h-5 w-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M3 18v-6.5A2.5 2.5 0 0 1 5.5 9h13A2.5 2.5 0 0 1 21 11.5V18" />
      <path d="M3 14h18" />
      <path d="M3 18v2M21 18v2" />
      <path d="M7 9V6.5h10V9" />
    </svg>
  );
}

export function Bath({ className = "h-5 w-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z" />
      <path d="M6 12V6.8A2.3 2.3 0 0 1 10.3 6" />
      <path d="M7 19v2M17 19l1 2" />
    </svg>
  );
}

export function Ruler({ className = "h-5 w-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M4 15.5 15.5 4l4.5 4.5L8.5 20 4 15.5Z" />
      <path d="m8 11 2 2M11 8l2 2M14 5l2 2" />
    </svg>
  );
}

export function Heart({ className = "h-4 w-4", filled = false, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      {...base}
      fill={filled ? "currentColor" : "none"}
      {...props}
    >
      <path d="M12 20.5S3.8 15.4 3.8 9.6a4.6 4.6 0 0 1 8.2-2.9 4.6 4.6 0 0 1 8.2 2.9c0 5.8-8.2 10.9-8.2 10.9Z" />
    </svg>
  );
}

export function Close({ className = "h-5 w-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Menu({ className = "h-5 w-5", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function Search({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

export function Check({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function Key({ className = "h-6 w-6", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <circle cx="8" cy="8" r="4" />
      <path d="m11 11 8 8" />
      <path d="m16 16 2-2 2 2" />
    </svg>
  );
}

export function Mail({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Calendar({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function Sliders({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </svg>
  );
}

export function Instagram({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </svg>
  );
}

export function LinkedIn({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <path d="M5 9v10M5 5.5v.01M10 19v-5.5a3 3 0 0 1 6 0V19" />
      <path d="M10 9v10" />
    </svg>
  );
}

export function Pinterest({ className = "h-4 w-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10 20c1.2-3 1.8-5.2 2-6.4" />
      <path d="M9.5 12.4c-.6-1.6.2-3.4 1.9-3.8 1.7-.4 3 .6 3 2.2 0 1.8-1.2 3-2.4 3-.8 0-1.4-.6-1.2-1.4" />
    </svg>
  );
}
