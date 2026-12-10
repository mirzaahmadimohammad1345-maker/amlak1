import { reasons, stats } from "../../data/site";
import Reveal from "../ui/Reveal";

export default function WhySection() {
  return (
    <section aria-labelledby="why-title" className="bg-navy py-16 text-white sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="label-xs">Why Horizon</p>
            <h2
              id="why-title"
              className="mt-4 font-display text-[2rem] leading-[1.1] font-bold tracking-[-0.02em] sm:text-[2.4rem] lg:text-[2.85rem]"
            >
              A standard of trust,
              <br className="hidden sm:block" /> built over eighteen years
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-white/60">
              We are a small house by design. Fewer clients, deeper advice, and a portfolio that
              is deliberately hard to get into.
            </p>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-x-8 gap-y-9 sm:gap-x-12">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t border-white/15 pt-5">
                <p className="font-display text-[2rem] leading-none font-bold tracking-tight sm:text-[2.5rem]">
                  {stat.value}
                  <span className="ml-1 align-super text-sm font-medium text-champagne">
                    {stat.suffix}
                  </span>
                </p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-white/50">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 60}>
              <div className="border-t border-white/15 pt-5">
                <h3 className="font-display text-[15px] font-semibold text-white">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/50">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
