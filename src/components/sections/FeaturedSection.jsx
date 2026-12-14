import { properties } from "../../data/properties";
import FeaturedCarousel from "../properties/FeaturedCarousel";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { ArrowLeft } from "../ui/icons";

const featured = properties.filter((property) => property.featured).slice(0, 6);

export default function FeaturedSection() {
  return (
    <section aria-labelledby="featured-title" className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="label-xs">ویژه</p>
          <h2
            id="featured-title"
            className="mt-3 font-display text-[1.8rem] font-bold text-navy sm:text-[2.2rem] lg:text-[2.5rem]"
          >
            املاک ویژه
          </h2>
        </Reveal>

        <FeaturedCarousel items={featured} />

        <Reveal className="mt-10 flex justify-center sm:mt-12">
          <Button to="/properties" variant="outline" size="md">
            همهٔ املاک را ببینید
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
