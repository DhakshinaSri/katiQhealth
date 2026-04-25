import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { RightArrowIcon } from "@/components/common-components/icons";

export default function WhyChooseUs() {

  const items = [
    {
      title: "Expertise-Driven Delivery",
      desc: "Our team consists of trained and experienced professionals who understand the complexities of healthcare systems and processes.",
    },
    {
      title: "Global Delivery Advantage",
      desc: "With operations in Bengaluru and Noida, we provide scalable, cost-effective solutions while maintaining high-quality standards.",
    },
    {
      title: "Accuracy & Compliance",
      desc: "We adhere strictly to international healthcare regulations, ensuring reliable and compliant service delivery.",
    },
    {
      title: "Process Efficiency",
      desc: "Structured workflows and continuous monitoring help us deliver consistent and timely results.",
    },
    {
      title: "Customized Solutions",
      desc: "We tailor our services to meet the unique requirements of each healthcare provider.",
    },
    {
      title: "Patient-Centric Focus",
      desc: "Every service we provide ultimately contributes to improving patient care and satisfaction.",
    },
    {
      title: "Technology-Enabled Operations",
      desc: "We leverage intelligent tools to enhance productivity while maintaining human oversight for accuracy and reliability.",
    },
  ];

  const scrollRef = useRef(null);

  /* 🔥 Auto scroll effect */
  useEffect(() => {
    const container = scrollRef.current;
    let scrollAmount = 0;

    const scroll = () => {
      if (!container) return;

      scrollAmount += 1;
      container.scrollLeft += 1;

      // loop
      if (scrollAmount >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
        scrollAmount = 0;
      }
    };

    const interval = setInterval(scroll, 20); // speed control

    return () => clearInterval(interval);
  }, []);

  /* 🔹 Card */
  const Pill = ({ item }) => (
    <div className="min-w-[260px] max-w-[260px] border border-white/30 rounded-2xl bg-[#5b417a] text-white flex flex-col items-center justify-center text-center px-4 py-4">
      <h3 className="font-semibold text-sm md:text-base mb-2">
        {item.title}
      </h3>
      <p className="text-xs md:text-sm text-white/80 leading-snug">
        {item.desc}
      </p>
    </div>
  );

  return (
    <section className="w-full bg-[#604185] text-white py-16 px-6">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">

        {/* LEFT */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h2 className="font-extrabold leading-none">
            <span className="block text-5xl md:text-7xl">WHY</span>
            <span className="block text-5xl md:text-7xl">CHOOSE</span>

            <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#CEDD88] rounded-full flex items-center justify-center text-black">
                <RightArrowIcon size={20} />
              </div>
              <span className="text-5xl md:text-7xl font-extrabold text-transparent [-webkit-text-stroke:2px_white]">
                US
              </span>
            </div>
          </h2>
        </div>

        {/* RIGHT - CAROUSEL */}
        <div className="w-full overflow-hidden">

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-scroll scrollbar-hide"
          >
            {/* Duplicate items for infinite loop */}
            {[...items, ...items].map((item, index) => (
              <Pill key={index} item={item} />
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}