// TrustedService.jsx
import ServiceImg from "@/assets/ServiceImg.png";
import { Link } from "react-router-dom";

export default function ServiceHero() {
  return (
    <section className="pt-28 sm:pt-24 lg:pt-28 pb-12 bg-white text-center relative">
      <div className="max-w-10xl mx-auto px-4">
        {/* Image */}
        <div className="flex justify-center relative">
          <img
            src={ServiceImg}
            alt="Trusted Section"
            className="w-full max-w-20xl object-contain"
          />
        </div>

        {/* Heading & Subheading (overlapping upwards) */}
        <div className="max-w-3xl mx-auto -mt-8 sm:-mt-16 lg:mt-4 relative z-10">
          <h1 className="mt-10 text-2xl sm:text-3xl lg:text-[48px] font-bold text-black leading-snug">
            Our Services
          </h1>
          <p className="mt-3 text-lg sm:text-lg lg:text-[16px] font-medium text-gray-600 mb-10">
            KatiQ Health offers a comprehensive range of healthcare support services that enable 
            providers to focus on patient care while we manage critical operational functions with 
            precision. Our approach integrates expert knowledge, intelligent systems, and structured 
            processes to drive efficiency, accuracy, and improved financial outcomes across healthcare 
            organizations.
          </p>
        </div>
      </div>
    </section>
  );
}
