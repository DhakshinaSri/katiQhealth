import BridgeGap from "@/assets/bridgegap.png";

export default function MainSection2() {
  return (
    <section className="w-full bg-[#F8F8F8] py-16 px-6 md:px-16">
      <div className="grid md:grid-cols-3 gap-10 items-center p-5">

        {/* LEFT TEXT */}
        <div className="text-gray-800 text-base md:text-lg leading-relaxed text-justify">
          <p>
            In today’s fast-paced healthcare environment, administrative
            complexity often diverts attention from what truly matters—patient
            care. At KatiQ Health, we bridge this gap by managing critical
            operational functions with precision, enabling healthcare
            professionals to focus entirely on clinical excellence.
          </p>
        </div>

        {/* CENTER IMAGE WITH ORBIT */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">

            {/* Orbit */}
            <div className="orbit absolute inset-0 z-0">
              <div className="orbit-path"></div>
              <div className="orbit-rotate">
                <div className="orbit-dot"></div>
              </div>
            </div>

            {/* Outer Ring */}
            <div className="absolute inset-0 rounded-full border-[2px] border-[#604185] z-10"></div>

            {/* Inner Ring */}
            <div className="absolute inset-3 rounded-full border border-[#604185] opacity-60 z-10"></div>

            {/* Image */}
            <div className="w-[90%] h-[90%] rounded-full overflow-hidden z-20">
              <img
                src={BridgeGap}
                alt="Healthcare Illustration"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="text-gray-900 text-base md:text-lg leading-relaxed text-justify">
          <p>
            Our integrated approach combines domain expertise, structured
            workflows, and intelligent tools to enhance productivity, reduce
            errors, and improve financial outcomes for healthcare providers.
          </p>
        </div>

      </div>
    </section>
  );
}