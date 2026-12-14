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
        alt="ویلای مدرن شیشه‌ای کنار استخری بی‌کرانه در گرگ‌ومیش"
        fetchPriority="high"
        decoding="async"
        className="anim-hero-image absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[62rem] px-5 pt-[17vh] text-center sm:px-8 sm:pt-[16vh] lg:pt-[15vh]">
        <h1
          id="hero-title"
          className="anim-fade-up font-display text-[2rem] leading-[1.25] font-bold text-white sm:text-[2.9rem] lg:text-[3.9rem] xl:text-[4.2rem]"
          style={{ animationDelay: "90ms" }}
        >
          خانه‌ها و سرمایه‌گذاری‌های
          <br className="hidden sm:block" /> استثنایی را کشف کنید
        </h1>
        <p
          className="anim-fade-up mx-auto mt-5 max-w-[34rem] text-[14.5px] leading-relaxed text-white/80 sm:mt-6 sm:text-[17px]"
          style={{ animationDelay: "230ms" }}
        >
          املاک ممتاز در بهترین موقعیت‌ها. خانهٔ رؤیایی یا سرمایه‌گذاری درست را با اطمینان پیدا
          کنید.
        </p>
      </div>
    </section>
  );
}
