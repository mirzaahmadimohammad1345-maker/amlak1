import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigation, brand } from "../../data/site";
import Logo from "./Logo";
import Button from "../ui/Button";
import { Close, Menu, Phone } from "../ui/icons";

const SCROLL_THRESHOLD = 24;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const overHero = pathname === "/";
  const solid = scrolled || !overHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-navy/10 bg-white/95 backdrop-blur-md"
          : "border-b border-white/10 bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:h-[76px] sm:px-8">
        <Logo tone={solid ? "dark" : "light"} onClick={() => setMenuOpen(false)} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative block py-2 text-[12.5px] font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-champagne after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      solid
                        ? isActive
                          ? "text-navy after:scale-x-100"
                          : "text-navy/65 hover:text-navy"
                        : isActive
                          ? "text-white after:scale-x-100"
                          : "text-white/75 hover:text-white"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={brand.phoneHref}
            className={`hidden items-center gap-2.5 rounded-lg border px-4 py-2.5 text-[12px] font-medium tracking-tight transition-colors duration-300 sm:inline-flex ${
              solid
                ? "border-navy/15 text-navy hover:border-navy hover:bg-navy hover:text-white"
                : "border-white/35 text-white hover:border-white hover:bg-white hover:text-navy"
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            {brand.phone}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
              solid
                ? "border-navy/15 text-navy hover:bg-navy hover:text-white"
                : "border-white/30 text-white hover:bg-white hover:text-navy"
            }`}
          >
            {menuOpen ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-navy-deep transition-all duration-300 sm:top-[76px] lg:hidden ${
          menuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pt-6 pb-10">
          <ul className="flex flex-col">
            {navigation.map((item, index) => (
              <li key={item.to} className="border-b border-white/10">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 font-display text-xl font-medium transition-colors ${
                      isActive ? "text-champagne" : "text-white/90 hover:text-champagne"
                    }`
                  }
                >
                  {item.label}
                  <span className="text-[10px] tracking-[0.2em] text-white/25">
                    0{index + 1}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4">
            <Button href={brand.phoneHref} variant="light" size="lg" className="w-full">
              <Phone className="h-4 w-4" />
              {brand.phone}
            </Button>
            <p className="text-center text-[11px] tracking-[0.18em] text-white/40 uppercase">
              {brand.hours}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
