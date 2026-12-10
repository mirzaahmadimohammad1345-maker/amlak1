import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import PropertyGallery from "../components/properties/PropertyGallery";
import PropertyCard from "../components/properties/PropertyCard";
import InquiryModal from "../components/contact/InquiryModal";
import Button from "../components/ui/Button";
import Reveal from "../components/ui/Reveal";
import { useFavorites } from "../context/FavoritesContext";
import { formatPrice, getProperty, similarProperties } from "../data/properties";
import { team } from "../data/team";
import { brand } from "../data/site";
import { image } from "../lib/images";
import {
  Bath,
  Bed,
  Calendar,
  Check,
  Heart,
  Mail,
  MapPin,
  Phone,
  Ruler,
} from "../components/ui/icons";

export default function PropertyDetail() {
  const { slug } = useParams();
  const property = getProperty(slug);
  const [inquiry, setInquiry] = useState(null);
  const { isFavorite, toggle } = useFavorites();

  if (!property) {
    return (
      <section className="mx-auto max-w-xl px-5 pt-32 pb-24 text-center">
        <p className="label-xs">Not found</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-navy">
          This residence is no longer listed
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-body">
          It may have been sold or withdrawn. Browse the current portfolio for available homes.
        </p>
        <Button to="/properties" className="mt-7">
          View properties
        </Button>
      </section>
    );
  }

  const agent = team.find((member) => member.slug === property.agent) ?? team[0];
  const saved = isFavorite(property.slug);
  const similar = similarProperties(property.slug, 3);

  const specs = [
    { icon: Bed, value: property.beds, label: "Bedrooms" },
    { icon: Bath, value: property.baths, label: "Bathrooms" },
    { icon: Ruler, value: `${property.sqft.toLocaleString()} sq ft`, label: "Interior" },
    { icon: MapPin, value: property.lot, label: "Land" },
    { icon: Calendar, value: property.year, label: "Built" },
    { icon: Ruler, value: property.type, label: "Type" },
  ];

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 sm:px-8 sm:pt-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[11.5px] text-navy/45">
            <li>
              <Link to="/" className="transition-colors hover:text-navy">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/properties" className="transition-colors hover:text-navy">
                Properties
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-navy/70" aria-current="page">
              {property.name}
            </li>
          </ol>
        </nav>

        <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label-xs">
              {property.type} · {property.year}
            </p>
            <h1 className="mt-3 max-w-2xl font-display text-[1.9rem] leading-[1.1] font-bold tracking-[-0.025em] text-navy sm:text-[2.6rem]">
              {property.name}
            </h1>
            <p className="mt-2.5 flex items-center gap-1.5 text-[13.5px] text-body">
              <MapPin className="h-3.5 w-3.5 text-champagne" />
              {property.city}, {property.region}, {property.country}
            </p>
          </div>

          <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-3">
            <p className="font-display text-[1.35rem] font-bold tracking-tight text-navy sm:text-[1.6rem]">
              {formatPrice(property.price)}
            </p>
            <button
              type="button"
              onClick={() => toggle(property.slug, property.name)}
              aria-pressed={saved}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-[12px] font-medium transition-colors ${
                saved
                  ? "border-navy bg-navy text-white"
                  : "border-navy/15 text-navy hover:border-navy"
              }`}
            >
              <Heart className="h-3.5 w-3.5" filled={saved} />
              {saved ? "Saved" : "Save"}
            </button>
          </div>
        </header>

        <div className="mt-6">
          <PropertyGallery gallery={property.gallery} name={property.name} />
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1.55fr_0.95fr] lg:gap-14">
          <div>
            <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-navy/10 bg-navy/10">
              {specs.map((spec) => (
                <div key={spec.label} className="bg-white p-3.5 sm:p-4">
                  <spec.icon className="h-4.5 w-4.5 text-champagne" />
                  <p className="mt-2.5 font-display text-[13px] font-semibold text-navy sm:text-[15px]">
                    {spec.value}
                  </p>
                  <p className="mt-0.5 text-[9.5px] tracking-[0.14em] text-navy/40 uppercase sm:text-[10.5px]">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>

            <section aria-labelledby="overview-title" className="mt-10">
              <h2
                id="overview-title"
                className="font-display text-[1.25rem] font-semibold text-navy"
              >
                Overview
              </h2>
              {property.description.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 text-[15px] leading-[1.85] text-body">
                  {paragraph}
                </p>
              ))}
            </section>

            <section aria-labelledby="features-title" className="mt-10">
              <h2
                id="features-title"
                className="font-display text-[1.25rem] font-semibold text-navy"
              >
                Key features
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[14px] text-navy/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="amenities-title" className="mt-10">
              <h2
                id="amenities-title"
                className="font-display text-[1.25rem] font-semibold text-navy"
              >
                Amenities
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-navy/10 bg-ivory px-3.5 py-1.5 text-[12px] text-navy/70"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside aria-label="Agent" className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-navy/10 bg-ivory p-5 sm:p-6">
              <p className="label-xs">Your advisor</p>
              <div className="mt-4 flex items-center gap-3.5">
                <img
                  src={image(agent.photo, 240)}
                  alt={`Portrait of ${agent.name}`}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-[15px] font-semibold text-navy">{agent.name}</p>
                  <p className="mt-0.5 text-[12px] text-body">{agent.role}</p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 text-[13px]">
                <a
                  href={brand.phoneHref}
                  className="flex items-center gap-2.5 text-navy/70 transition-colors hover:text-navy"
                >
                  <Phone className="h-3.5 w-3.5 text-champagne" />
                  {brand.phone}
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center gap-2.5 break-all text-navy/70 transition-colors hover:text-navy"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-champagne" />
                  {agent.email}
                </a>
              </div>

              <Button onClick={() => setInquiry("contact")} className="mt-5 w-full">
                Contact agent
              </Button>
              <Button
                onClick={() => setInquiry("viewing")}
                variant="outline"
                className="mt-2.5 w-full"
              >
                Schedule a viewing
              </Button>
              <p className="mt-3 text-center text-[11px] text-navy/40">{brand.hours}</p>
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="similar-title" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="label-xs">More to see</p>
              <h2
                id="similar-title"
                className="mt-3 font-display text-[1.6rem] font-bold tracking-[-0.02em] text-navy sm:text-[2rem]"
              >
                Similar properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="shrink-0 text-[12px] font-medium text-navy/60 underline decoration-navy/20 underline-offset-4 transition-colors hover:text-navy"
            >
              View all
            </Link>
          </Reveal>

          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {similar.map((item) => (
              <li key={item.slug} className="aspect-[4/5]">
                <PropertyCard property={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[9.5px] tracking-[0.16em] text-navy/40 uppercase">Price</p>
            <p className="font-display text-[15px] font-bold text-navy">
              {formatPrice(property.price)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggle(property.slug, property.name)}
              aria-pressed={saved}
              aria-label={saved ? "Remove from saved homes" : "Save this property"}
              className={`flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
                saved ? "border-navy bg-navy text-white" : "border-navy/15 text-navy"
              }`}
            >
              <Heart className="h-4 w-4" filled={saved} />
            </button>
            <Button onClick={() => setInquiry("contact")} size="md">
              Contact agent
            </Button>
          </div>
        </div>
      </div>

      <InquiryModal
        open={Boolean(inquiry)}
        intent={inquiry ?? "contact"}
        onClose={() => setInquiry(null)}
        property={property}
      />
    </div>
  );
}
