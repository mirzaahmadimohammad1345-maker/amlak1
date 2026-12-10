import { Link } from "react-router-dom";

const variants = {
  primary: "bg-navy text-white hover:bg-navy-deep",
  outline: "border border-navy/15 text-navy hover:border-navy hover:bg-navy hover:text-white",
  light: "bg-white text-navy hover:bg-ivory",
  ghost: "text-navy hover:text-champagne",
};

const sizes = {
  sm: "h-10 px-5 text-[12px]",
  md: "h-11 px-6 text-[13px]",
  lg: "h-12 px-7 text-sm",
};

export default function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2.5 rounded-lg font-medium tracking-tight transition-colors duration-300",
    variants[variant],
    sizes[size],
    className,
  ].join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
