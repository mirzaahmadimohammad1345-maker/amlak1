import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 pt-32 pb-24 text-center sm:pt-40">
      <p className="label-xs">۴۰۴</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-navy sm:text-4xl">
        این نشانی وجود ندارد
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-body">
        صفحه‌ای که دنبالش بودید جابه‌جا شده یا هرگز اینجا نبوده است. مجموعهٔ املاک جای خوبی برای
        شروع دوباره است.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button to="/">بازگشت به خانه</Button>
        <Button to="/properties" variant="outline">
          دیدن املاک
        </Button>
      </div>
    </section>
  );
}
