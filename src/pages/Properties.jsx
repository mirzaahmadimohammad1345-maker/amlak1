import { useMemo, useState } from "react";
import PropertyCard from "../components/properties/PropertyCard";
import Button from "../components/ui/Button";
import { Heart, Search } from "../components/ui/icons";
import { locations, priceBands, properties, propertyTypes } from "../data/properties";
import { useFavorites } from "../context/FavoritesContext";
import { faDigits } from "../lib/numbers";

const selectClass =
  "h-10 w-full appearance-none rounded-lg border border-navy/15 bg-white ps-3 pe-7 text-[12.5px] font-medium text-navy transition-colors hover:border-navy/30 focus:border-navy focus:outline-none";

function Select({ label, value, onChange, children }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select aria-label={label} value={value} onChange={onChange} className={selectClass}>
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute top-1/2 end-2.5 h-3.5 w-3.5 -translate-y-1/2 text-navy/40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}

const initialFilters = {
  query: "",
  location: "all",
  type: "all",
  price: "any",
  beds: "any",
  baths: "any",
  sort: "featured",
};

export default function Properties() {
  const [filters, setFilters] = useState(initialFilters);
  const [savedOnly, setSavedOnly] = useState(false);
  const { favorites } = useFavorites();

  const results = useMemo(() => {
    const band = priceBands.find((item) => item.value === filters.price) ?? priceBands[0];
    const term = filters.query.trim().toLowerCase();

    const list = properties.filter((property) => {
      const haystack =
        `${property.name} ${property.city} ${property.region} ${property.type}`.toLowerCase();
      if (term && !haystack.includes(term)) return false;
      if (
        filters.location !== "all" &&
        `${property.city}، ${property.region}` !== filters.location
      )
        return false;
      if (filters.type !== "all" && property.type !== filters.type) return false;
      if (filters.beds !== "any" && property.beds < Number(filters.beds)) return false;
      if (filters.baths !== "any" && property.baths < Number(filters.baths)) return false;
      if (band.min && property.price < band.min) return false;
      if (band.max && property.price >= band.max) return false;
      if (savedOnly && !favorites.includes(property.slug)) return false;
      return true;
    });

    if (filters.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (filters.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (filters.sort === "beds") list.sort((a, b) => b.beds - a.beds);
    if (filters.sort === "featured")
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    return list;
  }, [filters, savedOnly, favorites]);

  function update(field) {
    return (event) => setFilters((current) => ({ ...current, [field]: event.target.value }));
  }

  const filtered =
    filters.query !== "" ||
    filters.location !== "all" ||
    filters.type !== "all" ||
    filters.price !== "any" ||
    filters.beds !== "any" ||
    filters.baths !== "any" ||
    savedOnly;

  function reset() {
    setFilters(initialFilters);
    setSavedOnly(false);
  }

  return (
    <>
      <section className="bg-ivory pt-28 pb-10 sm:pt-32 sm:pb-12">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">مجموعه</p>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-[2.1rem] font-bold text-navy sm:text-[2.7rem]">
                املاک
              </h1>
              <p className="mt-2.5 max-w-lg text-[15px] leading-[1.9] text-body">
                گزینشی سنجیده از خانه‌های معماری‌شده، اقامتگاه‌های ساحلی و عمارت‌های خصوصی — هر
                کدام با یک مشاور اختصاصی.
              </p>
            </div>
            <p className="text-[12px] text-navy/40">
              {faDigits(properties.length)} اقامتگاه
            </p>
          </div>
        </div>
      </section>

      <div className="border-b border-navy/10 bg-white/95 backdrop-blur-md lg:sticky lg:top-[76px] lg:z-30">
        <div className="mx-auto max-w-[1320px] px-5 py-3.5 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-navy/35" />
              <label className="sr-only" htmlFor="property-search">
                جست‌وجوی املاک
              </label>
              <input
                id="property-search"
                type="search"
                value={filters.query}
                onChange={update("query")}
                placeholder="جست‌وجوی نام، شهر یا نوع"
                className="h-10 w-full rounded-lg border border-navy/15 bg-white ps-9 pe-3 text-[13px] text-navy transition-colors placeholder:text-navy/35 focus:border-navy focus:outline-none"
              />
            </div>

            <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              <Select label="موقعیت" value={filters.location} onChange={update("location")}>
                <option value="all">همهٔ موقعیت‌ها</option>
                {locations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>

              <Select label="نوع ملک" value={filters.type} onChange={update("type")}>
                <option value="all">همهٔ انواع</option>
                {propertyTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>

              <Select label="بازهٔ قیمت" value={filters.price} onChange={update("price")}>
                {priceBands.map((band) => (
                  <option key={band.value} value={band.value}>
                    {band.label}
                  </option>
                ))}
              </Select>

              <Select label="اتاق خواب" value={filters.beds} onChange={update("beds")}>
                <option value="any">هر تعداد</option>
                <option value="3">۳+ اتاق</option>
                <option value="4">۴+ اتاق</option>
                <option value="5">۵+ اتاق</option>
              </Select>

              <Select label="سرویس بهداشتی" value={filters.baths} onChange={update("baths")}>
                <option value="any">هر تعداد</option>
                <option value="3">۳+ سرویس</option>
                <option value="4">۴+ سرویس</option>
                <option value="5">۵+ سرویس</option>
              </Select>
            </div>

            <div className="lg:w-44">
              <Select label="مرتب‌سازی" value={filters.sort} onChange={update("sort")}>
                <option value="featured">ویژه‌ها اول</option>
                <option value="price-asc">قیمت: کم به زیاد</option>
                <option value="price-desc">قیمت: زیاد به کم</option>
                <option value="beds">بیشترین اتاق خواب</option>
              </Select>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-[12px] text-body" aria-live="polite">
              <span className="font-semibold text-navy">{faDigits(results.length)}</span> ملک
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSavedOnly((current) => !current)}
                aria-pressed={savedOnly}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11.5px] font-medium transition-colors ${
                  savedOnly
                    ? "border-navy bg-navy text-white"
                    : "border-navy/15 text-navy/70 hover:border-navy/40 hover:text-navy"
                }`}
              >
                <Heart className="h-3.5 w-3.5" filled={savedOnly} />
                ذخیره‌شده‌ها ({faDigits(favorites.length)})
              </button>
              {filtered && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-[11.5px] font-medium text-navy/50 underline decoration-navy/20 underline-offset-4 transition-colors hover:text-navy"
                >
                  پاک کردن همه
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-navy/15 py-20 text-center">
              <p className="font-display text-lg font-semibold text-navy">
                ملکی با این فیلترها پیدا نشد
              </p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-body">
                بازهٔ قیمت را بازتر کنید، موقعیت دیگری انتخاب کنید یا جست‌وجو را پاک کنید.
              </p>
              <Button onClick={reset} variant="outline" className="mt-6">
                پاک کردن فیلترها
              </Button>
            </div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {results.map((property) => (
                <li key={property.slug} className="aspect-[4/5]">
                  <PropertyCard property={property} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
