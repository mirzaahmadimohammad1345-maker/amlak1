import { Link } from "react-router-dom";
import { image, srcSet as buildSrcSet, sizes as sizeMap } from "../../lib/images";
import { formatPrice } from "../../data/properties";
import { useFavorites } from "../../context/FavoritesContext";
import { Heart, MapPin } from "../ui/icons";

/**
 * The single property card used across the site.
 * variant: "grid" (portrait, full detail) | "feature" (wide) | "compact" (narrow rail).
 */
export default function PropertyCard({
  property,
  variant = "grid",
  priority = false,
  className = "",
}) {
  const { isFavorite, toggle } = useFavorites();
  const saved = isFavorite(property.slug);
  const wide = variant === "feature";
  const compact = variant === "compact";
  const imageId = property.image || property.gallery[0];

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-xl bg-navy transition-transform duration-500 hover:-translate-y-1 ${className}`}
    >
      <Link
        to={`/properties/${property.slug}`}
        className="block h-full rounded-xl focus-visible:outline-offset-4"
        aria-label={`${property.name}، ${property.city}، ${property.region} — ${formatPrice(property.price)}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <img
            src={image(imageId, wide ? 1200 : 800)}
            srcSet={buildSrcSet(imageId, wide ? [800, 1200, 1600] : [480, 800, 1100])}
            sizes={sizeMap.card}
            alt={`${property.name} در ${property.city}، ${property.region}`}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          />
          <div className="card-scrim absolute inset-0" aria-hidden="true" />

          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <h3
              className={`font-display font-semibold text-white ${
                compact ? "text-[13.5px] leading-snug" : wide ? "text-lg" : "text-[15px]"
              }`}
            >
              {property.name}
            </h3>
            <div className="mt-2 flex items-end justify-between gap-3">
              <p
                className={`flex items-center gap-1.5 text-white/70 ${
                  compact ? "text-[10.5px]" : "text-[11.5px]"
                }`}
              >
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  {property.city}، {property.region}
                </span>
              </p>
              <p
                className={`shrink-0 font-medium text-white ${compact ? "text-[11px]" : "text-xs"}`}
              >
                {formatPrice(property.price)}
              </p>
            </div>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggle(property.slug, property.name)}
        aria-pressed={saved}
        aria-label={
          saved
            ? `حذف ${property.name} از خانه‌های ذخیره‌شده`
            : `ذخیرهٔ ${property.name}`
        }
        className={`absolute top-3 end-3 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 ${
          saved
            ? "bg-white text-navy"
            : "bg-navy/25 text-white hover:bg-white hover:text-navy"
        }`}
      >
        <Heart className="h-4 w-4" filled={saved} />
      </button>

      {variant === "grid" && (
        <span className="pointer-events-none absolute top-3 start-3 rounded-full bg-navy/25 px-2.5 py-1 text-[9.5px] font-semibold text-white backdrop-blur-sm">
          {property.type}
        </span>
      )}
    </article>
  );
}
