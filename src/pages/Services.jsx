import ServiceHero from "@/components/service-components/ServiceHero";
import ServiceList from "@/components/service-components/ServicesList";
import WhyChooseUs from "@/components/service-components/WhyChooseUs";
import Humaniod from "@/components/home-components/Humaniod";
import Approaches from "@/components/home-components/Approaches";

export default function Services() {
  return (
    <div className="pt-20">
      <ServiceHero />
      <ServiceList />
      <WhyChooseUs />
      <Humaniod />
      <Approaches />
    </div>
  );
}