import { Link } from "react-router-dom";
import CtaBand from "../components/sections/CtaBand";
import Reveal from "../components/ui/Reveal";
import { services } from "../data/services";
import { ArrowUpRight } from "../components/ui/icons";

const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "A conversation about what you need — a home, a yield, a timeline — before we show you anything.",
  },
  {
    step: "02",
    title: "Search & curation",
    description:
      "A short list of five to eight properties, each visited and vetted by your advisor before you see it.",
  },
  {
    step: "03",
    title: "Negotiation",
    description:
      "Comparable evidence, a clear position and a strategy for terms, timing and contingencies.",
  },
  {
    step: "04",
    title: "Closing",
    description:
      "We coordinate surveys, inspections, legal and finance through to the handover of keys.",
  },
];

export default function Services() {
  return (
    <>
      <section className="bg-ivory pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">Services</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.1rem] leading-[1.08] font-bold tracking-[-0.025em] text-navy sm:text-[3rem] lg:text-[3.4rem]">
            Expertise across the whole journey.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-body">
            Buying, selling, investing or relocating — one senior team stays with you from the
            first conversation to the final signature.
          </p>
        </div>
      </section>

      <section aria-label="Services list" className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 50}>
                <Link
                  to="/contact"
                  className="group flex h-full flex-col justify-between rounded-xl border border-navy/10 bg-white p-6 transition-colors duration-300 hover:border-navy/25 hover:bg-ivory"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="text-[10.5px] font-semibold tracking-[0.18em] text-champagne">
                        {service.index}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy" />
                    </div>
                    <h2 className="mt-6 font-display text-[1.05rem] font-semibold text-navy">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-body">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-6 text-[11px] font-medium tracking-[0.14em] text-navy/40 uppercase transition-colors group-hover:text-navy">
                    Enquire
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-title" className="bg-ivory py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <p className="label-xs">How it works</p>
            <h2
              id="process-title"
              className="mt-4 font-display text-[1.8rem] font-bold tracking-[-0.02em] text-navy sm:text-[2.2rem]"
            >
              Four steps, no surprises
            </h2>
          </Reveal>

          <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <Reveal key={item.step} as="li" delay={index * 60}>
                <div className="border-t border-navy/15 pt-5">
                  <span className="text-[10.5px] font-semibold tracking-[0.18em] text-champagne">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-[15px] font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-body">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
