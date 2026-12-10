import { image, srcSet as buildSrcSet } from "../../lib/images";

const HERO_IMAGE = "1600585154340-be6161a56a0c";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex h-[84svh] min-h-[540px] w-full items-start justify-center overflow-hidden bg-navy sm:h-[88svh] lg:h-[92svh]"
    >
      <img
        src={image(HERO_IMAGE, 1920, 80)}
        srcSet={buildSrcSet(HERO_IMAGE, [768, 1280, 1920, 2400], 80)}
        sizes="100vw"
        alt="A modern glass-walled villa beside an infinity pool at blue hour"
        fetchPriority="high"
        decoding="async"
        className="anim-hero-image absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[62rem] px-5 pt-[17vh] text-center sm:px-8 sm:pt-[16vh] lg:pt-[15vh]">
        <h1
          id="hero-title"
          className="anim-fade-up font-display text-[2.25rem] leading-[1.08] font-bold tracking-[-0.025em] text-white sm:text-[3.25rem] lg:text-[4.4rem] xl:text-[4.75rem]"
          style={{ animationDelay: "90ms" }}
        >
          Discover Exceptional
          <br className="hidden sm:block" /> Homes &amp; Investments
        </h1>
        <p
          className="anim-fade-up mx-auto mt-5 max-w-[34rem] text-[14.5px] leading-relaxed text-white/80 sm:mt-6 sm:text-[17px]"
          style={{ animationDelay: "230ms" }}
        >
          Premium properties in prime locations. Find your dream home or the perfect investment
          with confidence.
        </p>
      </div>
    </section>
  );
}
