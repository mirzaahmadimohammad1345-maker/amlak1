import { useRef } from "react";
import PropertyCard from "./PropertyCard";
import { useDragScroll } from "../../lib/useDragScroll";
import { ArrowLeft, ArrowRight } from "../ui/icons";

export default function FeaturedCarousel({ items }) {
  const scrollerRef = useRef(null);
  useDragScroll(scrollerRef);

  function slide(direction) {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 560);
    const sign = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: sign * direction * amount, behavior: "smooth" });
  }

  function onKeyDown(event) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const el = scrollerRef.current;
    const rtl = el && getComputedStyle(el).direction === "rtl";
    const forward = event.key === (rtl ? "ArrowLeft" : "ArrowRight");
    slide(forward ? 1 : -1);
  }

  return (
    <div className="relative mt-9 sm:mt-12">
      <button
        type="button"
        onClick={() => slide(-1)}
        aria-label="املاک قبلی"
        className="absolute top-1/2 start-0 z-20 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-white text-navy shadow-[0_6px_20px_rgba(15,23,42,0.12)] transition-colors duration-300 hover:bg-navy hover:text-white sm:flex rtl:translate-x-1/2"
      >
        <ArrowRight className="h-4 w-4" />
      </button>

      <div
        ref={scrollerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="املاک ویژه"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="no-scrollbar flex cursor-grab touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto pb-1 focus-visible:outline-offset-8"
      >
        {items.map((property, index) => (
          <div
            key={property.slug}
            className={`h-[330px] shrink-0 snap-start sm:h-[400px] lg:h-[440px] ${
              index === 0
                ? "w-[82%] sm:w-[54%] lg:w-[44%]"
                : "w-[62%] sm:w-[32%] lg:w-[22.5%]"
            }`}
          >
            <PropertyCard
              property={property}
              variant={index === 0 ? "feature" : "compact"}
              priority={index < 2}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => slide(1)}
        aria-label="املاک بعدی"
        className="absolute top-1/2 end-0 z-20 hidden h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-white text-navy shadow-[0_6px_20px_rgba(15,23,42,0.12)] transition-colors duration-300 hover:bg-navy hover:text-white sm:flex rtl:-translate-x-1/2"
      >
        <ArrowLeft className="h-4 w-4" />
      </button>
    </div>
  );
}
