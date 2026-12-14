import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { Calendar, Check, Phone } from "../ui/icons";
import { brand } from "../../data/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const fieldClass =
  "h-11 w-full rounded-lg border border-navy/15 bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-navy/30 focus:border-navy focus:outline-none";
const labelClass = "mb-1.5 block text-[11px] font-semibold text-navy/50";

/**
 * Enquiry form used inline on the contact page and inside the property dialogs.
 * intent: "contact" | "viewing"
 */
export default function InquiryForm({
  property = null,
  intent = "contact",
  resetKey,
  onDone,
  className = "",
}) {
  const viewing = intent === "viewing";
  const [values, setValues] = useState({ name: "", email: "", phone: "", date: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    setErrors({});
  }, [resetKey]);

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "لطفاً نام خود را بگویید.";
    if (!emailPattern.test(values.email.trim()))
      next.email = "لطفاً یک نشانی ایمیل معتبر وارد کنید.";
    if (viewing && !values.date) next.date = "یک تاریخ دلخواه انتخاب کنید.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className={`py-4 text-center ${className}`}>
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ivory text-champagne">
          <Check className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-navy">
          ممنون، {values.name.trim().split(" ")[0]}
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-body">
          {viewing
            ? `درخواست بازدید شما برای ${property?.name ?? "این ملک"} ثبت شد. یک مشاور تا یک روز کاری زمان را تأیید می‌کند.`
            : `یک مشاور تا یک روز کاری با شما تماس می‌گیرد${
                property ? ` درباره ${property.name}` : ""
              }.`}
        </p>
        {onDone && (
          <Button onClick={onDone} className="mt-6">
            بستن
          </Button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={className}>
      {property && (
        <p className="mb-4 text-[12px] text-navy/50">
          {property.name} · {property.city}، {property.region}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="inquiry-name">
            نام و نام خانوادگی
          </label>
          <input
            id="inquiry-name"
            value={values.name}
            onChange={update("name")}
            className={fieldClass}
            placeholder="علی رضایی"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
          />
          {errors.name && (
            <p id="inquiry-name-error" className="mt-1 text-[11px] text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="inquiry-email">
            ایمیل
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={values.email}
            onChange={update("email")}
            className={fieldClass}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inquiry-email-error" : undefined}
          />
          {errors.email && (
            <p id="inquiry-email-error" className="mt-1 text-[11px] text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="inquiry-phone">
            تلفن <span className="font-normal">(اختیاری)</span>
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            value={values.phone}
            onChange={update("phone")}
            className={fieldClass}
            placeholder={brand.phone}
            autoComplete="tel"
          />
        </div>

        {viewing && (
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="inquiry-date">
              تاریخ دلخواه
            </label>
            <input
              id="inquiry-date"
              type="date"
              value={values.date}
              onChange={update("date")}
              className={fieldClass}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "inquiry-date-error" : undefined}
            />
            {errors.date && (
              <p id="inquiry-date-error" className="mt-1 text-[11px] text-red-600">
                {errors.date}
              </p>
            )}
          </div>
        )}

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="inquiry-message">
            پیام
          </label>
          <textarea
            id="inquiry-message"
            value={values.message}
            onChange={update("message")}
            rows={3}
            className="w-full rounded-lg border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-navy/30 focus:border-navy focus:outline-none"
            placeholder="چیزی هست که باید بدانیم؟"
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full">
        {viewing ? (
          <>
            <Calendar className="h-4 w-4" /> درخواست بازدید
          </>
        ) : (
          <>
            <Phone className="h-4 w-4" /> ارسال پیام
          </>
        )}
      </Button>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-navy/40">
        ظرف یک روز کاری پاسخ می‌دهیم. اطلاعات شما هرگز به اشتراک گذاشته نمی‌شود.
      </p>
    </form>
  );
}
