import {
  FaSearch,
  FaSlidersH,
  FaPlayCircle,
  FaCheckCircle,
  FaChartLine
} from "react-icons/fa";

export default function OurApproach() {

  const strengths = [
    {
      icon: <FaSearch />,
      title: "Assessment",
      desc: "Understanding client requirements and workflows",
    },
    {
      icon: <FaSlidersH />,
      title: "Customization",
      desc: "Designing tailored solutions",
    },
    {
      icon: <FaPlayCircle />,
      title: "Execution",
      desc: "Delivering services with trained professionals",
    },
    {
      icon: <FaCheckCircle />,
      title: "Quality Assurance",
      desc: "Continuous monitoring and audits",
    },
    {
      icon: <FaChartLine />,
      title: "Optimization",
      desc: "Ongoing process improvement",
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-20 bg-[#F6F6F6]">
      {/* Top Layout */}
      <div className="grid lg:grid-cols-[1fr_1.3fr] gap-16 items-start">

        {/* LEFT SIDE TEXT */}
        <div className="max-w-lg">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Our{" "} <br />
            <span className="text-[#604185]">
              Approach
            </span>
          </h2>

          {/* Underline */}
          <div className="w-20 h-1 bg-[#604185] rounded mt-4 mb-6"></div>

          <p className="text-gray-600 leading-relaxed text-lg">
            At KatiQ Health, we follow a structured and transparent delivery model.
          </p>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div className="flex flex-col gap-5 max-w-xl mx-auto lg:mx-0">
          {strengths.map((item, index) => (
            <div
              key={index}
              className="bg-white px-6 py-5 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-4"
            >
              {/* Icon */}
              <div className="text-2xl text-[#604185]">
                {item.icon}
              </div>
              {/* Text */}
              <div className="flex flex-col">
                <h3 className="font-semibold text-gray-800 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}