import WhySection from "../components/sections/WhySection";
import TeamSection from "../components/sections/TeamSection";
import CtaBand from "../components/sections/CtaBand";
import Reveal from "../components/ui/Reveal";
import Button from "../components/ui/Button";
import { image, srcSet as buildSrcSet } from "../lib/images";
import { reasons } from "../data/site";
import { ArrowLeft } from "../components/ui/icons";

export default function About() {
  return (
    <>
      <section className="bg-ivory pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">درباره ما</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2rem] leading-[1.3] font-bold text-navy sm:text-[2.8rem] lg:text-[3.1rem]">
            خانه‌ای ساخته‌شده بر خویشتن‌داری، شواهد و نمایندگی آرام.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.9] text-body">
            املاک افق یک مشاورهٔ بوتیک برای خانه‌های معماری‌شده و سرمایه‌گذاری‌های سنجیده است.
            مجموعهٔ خود را کوچک نگه می‌داریم تا هر مشتری یک مشاور ارشد، نظری روشن و زمان کافی برای
            تصمیم درست داشته باشد.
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
              alt="ویلایی مدرن با استخری آینه‌ای در گرگ‌ومیش"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/7]"
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <h2 className="font-display text-[1.6rem] font-bold text-navy sm:text-[2rem]">
                ما کی هستیم
              </h2>
            </Reveal>
            <Reveal delay={80} className="space-y-4">
              <p className="text-[15px] leading-[1.95] text-body">
                در سال ۲۰۰۷ با یک ایدهٔ ساده شروع کردیم: اینکه خانه پیش از آنکه دارایی باشد، اثری
                از معماری است و خریدار حق دارد هر دو را بفهمد. هجده سال بعد، این ایده تغییر نکرده
                است. ما از یک آژانس معمول ملک کمتری را نمایندگی می‌کنیم، چون ترجیح می‌دهیم هر کدام
                را درست بشناسیم.
              </p>
              <p className="text-[15px] leading-[1.95] text-body">
                مشاوران ما در تگزاس، کالیفرنیا، آریزونا، نوادا و فلوریدا کار می‌کنند و برای مشتریانی
                که از خارج خرید می‌کنند شبکه‌ای از شرکا دارند. هر پیشنهاد با فروش‌های مقایسه‌ای،
                هزینه‌های نگهداری و نگاهی صادقانه به ارزش ملک در ده سال آینده پشتیبانی می‌شود.
              </p>
              <p className="text-[15px] leading-[1.95] text-body">
                صداقت، شفافیت و رضایت مشتری قلب همهٔ کاری است که می‌کنیم — از نخستین بازدید خصوصی
                تا روزی که کلیدها دست‌به‌دست می‌شوند.
              </p>
              <Button to="/properties" className="mt-2">
                دیدن مجموعه
                <ArrowLeft className="h-4 w-4" />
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
