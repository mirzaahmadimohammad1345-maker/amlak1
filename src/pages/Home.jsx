import Hero from "../components/sections/Hero";
import WhoWeAre from "../components/sections/WhoWeAre";
import FeaturedSection from "../components/sections/FeaturedSection";
import ServicesSection from "../components/sections/ServicesSection";
import WhySection from "../components/sections/WhySection";
import TeamSection from "../components/sections/TeamSection";
import CtaBand from "../components/sections/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FeaturedSection />
      <ServicesSection />
      <WhySection />
      <TeamSection />
      <CtaBand />
    </>
  );
}
