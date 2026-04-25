import AboutHero from "@/components/about-components/AboutHero";
import MakeSection2 from "@/components/about-components/MainSection2";
import OurApproach from "@/components/about-components/OurApproach";
import VisionMission from "@/components/about-components/VisionMission";
import Commitment from "@/components/about-components/Commitment";
import OurPresence from "@/components/about-components/OurPresence";

export default function About() {
  return (
    <div className="pt-20">
      <AboutHero />
      <MakeSection2 />
      <OurApproach />
      <OurPresence />
      <VisionMission />
      <Commitment />
    </div>
  );
}