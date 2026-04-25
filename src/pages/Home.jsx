import HeroSection from "@/components/home-components/HeroSection";
import MainSection from "@/components/home-components/mainsection";
import MainSection2 from "@/components/home-components/mainsection2";
import WhatWeDo from "@/components/home-components/WhatWeDo";
import AboutUs from "@/components/home-components/AboutUs";
import ServicesSection from "@/components/home-components/ServicesSection";
import Humaniod from "@/components/home-components/Humaniod";
import Approaches from "@/components/home-components/Approaches";

export default function Home() {
  return (
    <div className="pt-20">
      <HeroSection />
      <MainSection />
      <MainSection2 />
      <WhatWeDo />
      <AboutUs />
      <ServicesSection />
      <Humaniod />
      <Approaches />
    </div>
  );
}