import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { image, srcSet as buildSrcSet } from "../../lib/images";
import { ArrowLeft } from "../ui/icons";

export default function WhoWeAre() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="label-xs">درباره ما</p>
          <h2
            id="about-title"
            className="mt-4 font-display text-[1.9rem] leading-[1.3] font-bold text-navy sm:text-[2.4rem] lg:text-[2.8rem]"
          >
            ما کی هستیم
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.9] text-body">
            در املاک افق، آدم‌ها را به خانه‌های خارق‌العاده و سرمایه‌گذاری‌های هوشمند وصل می‌کنیم.
            صداقت، شفافیت و رضایت مشتری قلب همهٔ کاری است که می‌کنیم.
          </p>
          <Button to="/about" className="mt-8">
            بیشتر بدانید
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="grid h-[260px] grid-cols-[1.7fr_1fr] gap-3 sm:h-[360px] lg:h-[420px]">
            <div className="overflow-hidden rounded-xl bg-ivory">
              <img
                src={image("1512917774080-9991f1c4c750", 1100)}
                srcSet={buildSrcSet("1512917774080-9991f1c4c750", [640, 900, 1200])}
                sizes="(min-width: 1024px) 45vw, 65vw"
                alt="اقامتگاهی مدرن با استخر و تراس در گرگ‌ومیش"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out hover:scale-[1.04]"
              />
            </div>
            <div className="overflow-hidden rounded-xl bg-ivory">
              <img
                src={image("1600607687939-ce8a6c25118c", 640)}
                alt="جزئیاتی از فضای داخلی یک خانهٔ لوکس، به‌آرامی محو"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-110 object-cover blur-[3px]"
              />
            </div>
          </div>

          <Link
            to="/properties"
            aria-label="دیدن مجموعهٔ املاک"
            className="group absolute top-1/2 start-[63%] z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-[0_10px_30px_rgba(15,23,42,0.25)] transition-all duration-300 hover:bg-navy hover:text-white rtl:translate-x-1/2"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
