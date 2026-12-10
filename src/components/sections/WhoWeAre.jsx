import { Link } from "react-router-dom";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { image, srcSet as buildSrcSet } from "../../lib/images";
import { ArrowRight } from "../ui/icons";

export default function WhoWeAre() {
  return (
    <section aria-labelledby="about-title" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <p className="label-xs">About Us</p>
          <h2
            id="about-title"
            className="mt-4 font-display text-[2rem] leading-[1.08] font-bold tracking-[-0.02em] text-navy sm:text-[2.5rem] lg:text-[2.9rem]"
          >
            Who We Are
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-body">
            At Horizon Properties, we connect people with extraordinary homes and smart
            investments. Integrity, transparency, and client satisfaction are at the heart of
            everything we do.
          </p>
          <Button to="/about" className="mt-8">
            Learn More
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="grid h-[260px] grid-cols-[1.7fr_1fr] gap-3 sm:h-[360px] lg:h-[420px]">
            <div className="overflow-hidden rounded-xl bg-ivory">
              <img
                src={image("1512917774080-9991f1c4c750", 1100)}
                srcSet={buildSrcSet("1512917774080-9991f1c4c750", [640, 900, 1200])}
                sizes="(min-width: 1024px) 45vw, 65vw"
                alt="A contemporary residence with a pool and terrace at dusk"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out hover:scale-[1.04]"
              />
            </div>
            <div className="overflow-hidden rounded-xl bg-ivory">
              <img
                src={image("1600607687939-ce8a6c25118c", 640)}
                alt="Interior detail of a luxury home, softly blurred"
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-110 object-cover blur-[3px]"
              />
            </div>
          </div>

          <Link
            to="/properties"
            aria-label="Explore the property portfolio"
            className="group absolute top-1/2 left-[63%] z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-[0_10px_30px_rgba(15,23,42,0.25)] transition-all duration-300 hover:bg-navy hover:text-white"
          >
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
