import { useState } from "react";
import { Link } from "react-router-dom";
import { brand, navigation, socials } from "../../data/site";
import { services } from "../../data/services";
import Logo from "./Logo";
import { ArrowRight, Check, Instagram, LinkedIn, Mail, MapPin, Phone, Pinterest } from "../ui/icons";

const socialIcons = {
  Instagram,
  LinkedIn,
  Pinterest,
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  }

  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-8 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              {brand.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socials.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-semibold tracking-[0.24em] text-champagne uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.24em] text-champagne uppercase">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.title}>
                  <Link
                    to="/services"
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.24em] text-champagne uppercase">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href={brand.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-champagne" />
                  {brand.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-champagne" />
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                <span className="leading-relaxed">{brand.office}</span>
              </li>
            </ul>

            <form onSubmit={handleSubmit} className="mt-6" noValidate>
              <label
                htmlFor="footer-email"
                className="text-[11px] font-semibold tracking-[0.24em] text-white/40 uppercase"
              >
                Newsletter
              </label>
              <div className="mt-3 flex items-center gap-2 border-b border-white/20 pb-2 focus-within:border-champagne">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Your email address"
                  aria-invalid={status === "error"}
                  aria-describedby={status === "error" ? "footer-email-error" : undefined}
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the newsletter"
                  className="text-champagne transition-transform hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 min-h-5 text-[11px]">
                {status === "error" && (
                  <p id="footer-email-error" className="text-champagne-soft">
                    Please enter a valid email address.
                  </p>
                )}
                {status === "done" && (
                  <p className="flex items-center gap-1.5 text-white/60">
                    <Check className="h-3 w-3 text-champagne" /> You're on the list.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] tracking-wide text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase">{brand.hours}</p>
        </div>
      </div>
    </footer>
  );
}
