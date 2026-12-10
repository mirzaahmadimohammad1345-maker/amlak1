import { Link } from "react-router-dom";
import { services } from "../../data/services";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { ArrowRight, ArrowUpRight } from "../ui/icons";

export default function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-ivory py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="label-xs">Services</p>
          <h2
            id="services-title"
            className="mt-4 font-display text-[2rem] leading-[1.1] font-bold tracking-[-0.02em] text-navy sm:text-[2.4rem] lg:text-[2.75rem]"
          >
            Expertise,
            <br className="hidden sm:block" /> end to end
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-[1.8] text-body">
            One team for the whole journey — from the first private viewing to the day the keys
            change hands, and the investment decisions that follow.
          </p>
          <Button to="/services" variant="outline" className="mt-8">
            Explore services
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>

        <div>
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 40}>
              <Link
                to="/services"
                className="group flex items-start gap-5 border-t border-navy/10 py-6 transition-colors hover:border-navy/25"
              >
                <span className="mt-1 text-[10.5px] font-semibold tracking-[0.18em] text-champagne">
                  {service.index}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-[17px] font-semibold text-navy transition-colors group-hover:text-champagne">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-body">
                    {service.description}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy" />
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-navy/10" />
        </div>
      </div>
    </section>
  );
}
