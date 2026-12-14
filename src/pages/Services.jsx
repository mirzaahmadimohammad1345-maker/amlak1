import { Link } from "react-router-dom";
import CtaBand from "../components/sections/CtaBand";
import Reveal from "../components/ui/Reveal";
import { services } from "../data/services";
import { ArrowUpLeft } from "../components/ui/icons";

const process = [
  {
    step: "۰۱",
    title: "گفت‌وگو",
    description:
      "یک گفت‌وگو دربارهٔ آنچه لازم دارید — خانه، بازده، زمان‌بندی — پیش از آنکه چیزی نشان دهیم.",
  },
  {
    step: "۰۲",
    title: "جست‌وجو و گزینش",
    description:
      "فهرستی کوتاه از پنج تا هشت ملک که مشاورتان پیش از دیدن شما هر کدام را بازدید و بررسی کرده است.",
  },
  {
    step: "۰۳",
    title: "مذاکره",
    description:
      "شواهد مقایسه‌ای، موضعی روشن و راهبردی برای شرایط، زمان‌بندی و شروط معامله.",
  },
  {
    step: "۰۴",
    title: "بستن معامله",
    description:
      "کارشناسی، بازرسی، امور حقوقی و مالی را تا تحویل کلیدها هماهنگ می‌کنیم.",
  },
];

export default function Services() {
  return (
    <>
      <section className="bg-ivory pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">خدمات</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2rem] leading-[1.3] font-bold text-navy sm:text-[2.8rem] lg:text-[3.1rem]">
            تخصص در تمام مسیر.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.9] text-body">
            خرید، فروش، سرمایه‌گذاری یا جابه‌جایی — یک تیم ارشد از نخستین گفت‌وگو تا آخرین امضا
            همراه شما می‌ماند.
          </p>
        </div>
      </section>

      <section aria-label="فهرست خدمات" className="bg-white py-14 sm:py-16 lg:py-20">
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
                      <span className="text-[10.5px] font-semibold text-champagne">
                        {service.index}
                      </span>
                      <ArrowUpLeft className="h-4 w-4 text-navy/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 group-hover:text-navy" />
                    </div>
                    <h2 className="mt-6 font-display text-[1.05rem] font-semibold text-navy">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-body">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-6 text-[11px] font-medium text-navy/40 transition-colors group-hover:text-navy">
                    درخواست مشاوره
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
            <p className="label-xs">چطور کار می‌کند</p>
            <h2
              id="process-title"
              className="mt-4 font-display text-[1.7rem] font-bold text-navy sm:text-[2.1rem]"
            >
              چهار قدم، بدون غافلگیری
            </h2>
          </Reveal>

          <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <Reveal key={item.step} as="li" delay={index * 60}>
                <div className="border-t border-navy/15 pt-5">
                  <span className="text-[10.5px] font-semibold text-champagne">{item.step}</span>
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
