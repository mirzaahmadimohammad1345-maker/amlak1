import { reasons, stats } from "../../data/site";
import Reveal from "../ui/Reveal";

export default function WhySection() {
  return (
    <section aria-labelledby="why-title" className="bg-navy py-16 text-white sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="label-xs">چرا افق</p>
            <h2
              id="why-title"
              className="mt-4 font-display text-[1.9rem] leading-[1.3] font-bold sm:text-[2.3rem] lg:text-[2.7rem]"
            >
              استانداردی از اعتماد،
              <br className="hidden sm:block" /> ساخته‌شده در هجده سال
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.9] text-white/60">
              ما به‌عمد خانه‌ای کوچک هستیم. مشتری کمتر، مشاورهٔ عمیق‌تر و مجموعه‌ای که ورود به آن
              عمداً دشوار است.
            </p>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-x-8 gap-y-9 sm:gap-x-12">
            {stats.map((stat) => (
              <div key={stat.label} className="border-t border-white/15 pt-5">
                <p className="font-display text-[1.8rem] leading-none font-bold sm:text-[2.2rem]">
                  {stat.value}
                  <span className="ms-1 align-super text-sm font-medium text-champagne">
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
