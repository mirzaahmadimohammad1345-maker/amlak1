import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { ArrowLeft, Key } from "../ui/icons";

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 rounded-2xl bg-mist px-6 py-7 sm:px-8 md:flex-row md:items-center md:gap-8 lg:px-10 lg:py-9">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-champagne">
            <Key className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <h2
              id="cta-title"
              className="font-display text-[1.15rem] font-bold text-navy sm:text-[1.4rem]"
            >
              آماده‌اید ملک مناسب خود را پیدا کنید؟
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-body">
              بگذارید متخصصان ما شما را به خانه یا سرمایه‌گذاری درست برسانند.
            </p>
          </div>
          <Button to="/contact" size="lg" className="shrink-0 self-start md:self-auto">
            تماس بگیرید
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
