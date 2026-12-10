import WhySection from "../components/sections/WhySection";
import TeamSection from "../components/sections/TeamSection";
import CtaBand from "../components/sections/CtaBand";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { image, srcSet as buildSrcSet } from "../lib/images";
import { reasons } from "../data/site";
import { ArrowRight } from "../components/ui/icons";

export default function About() {
  return (
    <>
      <section className="bg-ivory pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">About Us</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.1rem] leading-[1.08] font-bold tracking-[-0.025em] text-navy sm:text-[3rem] lg:text-[3.4rem]">
            A house built on restraint, evidence and quiet representation.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-body">
            Horizon Properties is a boutique advisory for architectural homes and considered
            investments. We keep our portfolio small so every client gets a senior advisor, a
            clear opinion and the time to make a good decision.
          </p>
        </div>
      </section>

      <div className="bg-white pt-8 pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="overflow-hidden rounded-2xl bg-ivory">
            <img
              src={image("1613490493576-7fde63acd811", 1800)}
              srcSet={buildSrcSet("1613490493576-7fde63acd811", [800, 1200, 1800])}
              sizes="(min-width: 1320px) 1320px, 100vw"
              alt="A contemporary villa with a reflecting pool at dusk"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/7]"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <h2 className="font-display text-[1.7rem] font-bold tracking-[-0.02em] text-navy sm:text-[2.1rem]">
                Who we are
              </h2>
            </Reveal>
            <Reveal delay={80} className="space-y-4">
              <p className="text-[15px] leading-[1.85] text-body">
                We started in 2007 with a simple idea: that a home is a piece of architecture
                before it is an asset, and that buyers deserve to understand both. Eighteen years
                later that has not changed. We represent fewer properties than a typical agency
                because we would rather know each one properly.
              </p>
              <p className="text-[15px] leading-[1.85] text-body">
                Our advisors work across Texas, California, Arizona, Nevada and Florida, with a
                network of partners for clients buying from abroad. Every recommendation is backed
                by comparable sales, holding costs and an honest view of what the property will be
                worth in ten years.
              </p>
              <p className="text-[15px] leading-[1.85] text-body">
                Integrity, transparency and client satisfaction are at the heart of everything we
                do — from the first private viewing to the day the keys change hands.
              </p>
              <Button to="/properties" className="mt-2">
                Explore the portfolio
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 60}>
                <div className="border-t border-navy/10 pt-5">
                  <h3 className="font-display text-[15px] font-semibold text-navy">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <WhySection />
      <TeamSection />
      <CtaBand />
    </>
  );
}
