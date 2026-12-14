import { useCallback, useEffect, useState } from "react";
import Modal from "../ui/Modal";
import { image, srcSet as buildSrcSet } from "../../lib/images";
import { faDigits } from "../../lib/numbers";
import { ArrowLeft, ArrowRight, Close } from "../ui/icons";

export default function PropertyGallery({ gallery, name }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = gallery.length;

  const go = useCallback(
    (step) => setIndex((current) => (current + step + total) % total),
    [total],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event) => {
      if (event.key === "ArrowRight") go(-1);
      if (event.key === "ArrowLeft") go(1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightbox, go]);

  return (
    <div>
      <div className="group relative overflow-hidden rounded-2xl bg-navy">
        <img
          key={gallery[index]}
          src={image(gallery[index], 1800)}
          srcSet={buildSrcSet(gallery[index], [800, 1200, 1800])}
          sizes="(min-width: 1024px) 80vw, 100vw"
          alt={`${name} — تصویر ${faDigits(index + 1)} از ${faDigits(total)}`}
          className="anim-fade aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
          fetchPriority="high"
          decoding="async"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="تصویر قبلی"
          className="absolute top-1/2 start-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-white"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="تصویر بعدی"
          className="absolute top-1/2 end-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="absolute end-3 bottom-3 rounded-lg bg-white/95 px-3.5 py-2 text-[11px] font-medium text-navy shadow-md transition-colors hover:bg-white"
        >
          مشاهدهٔ همهٔ {faDigits(total)} عکس
        </button>
      </div>

      <ul className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
        {gallery.map((id, thumbIndex) => (
          <li key={id} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(thumbIndex)}
              aria-label={`نمایش تصویر ${faDigits(thumbIndex + 1)}`}
              aria-current={thumbIndex === index}
              className={`block overflow-hidden rounded-lg transition-all duration-300 ${
                thumbIndex === index
                  ? "ring-2 ring-champagne ring-offset-2 ring-offset-white"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={image(id, 320)}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-16 w-24 object-cover sm:h-20 sm:w-32"
              />
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={lightbox}
        onClose={() => setLightbox(false)}
        labelledBy="gallery-title"
        className="max-w-5xl"
      >
        <h2 id="gallery-title" className="pe-10 font-display text-sm font-semibold text-navy">
          {name} — {faDigits(index + 1)} / {faDigits(total)}
        </h2>
        <div className="relative mt-4">
          <img
            key={gallery[index]}
            src={image(gallery[index], 1800)}
            alt={`${name} — تصویر ${faDigits(index + 1)} از ${faDigits(total)}`}
            className="anim-fade max-h-[64svh] w-full rounded-lg object-contain"
          />
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="تصویر قبلی"
            className="absolute top-1/2 start-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md hover:bg-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="تصویر بعدی"
            className="absolute top-1/2 end-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy shadow-md hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setLightbox(false)}
            className="inline-flex items-center gap-2 text-xs font-medium text-navy/60 transition-colors hover:text-navy"
          >
            <Close className="h-3.5 w-3.5" /> بستن نمایشگر
          </button>
          <p className="text-[11px] text-navy/40">با ← → مرور کنید</p>
        </div>
      </Modal>
    </div>
  );
}
