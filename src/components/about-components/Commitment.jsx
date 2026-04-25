import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileCheck,
  Lock,
  BookOpen,
  BarChart3,
} from "lucide-react";

export default function Commitment() {
  const points = [
    {
      title: "High Accuracy Standards: Multi-level quality checks to minimize errors",
      icon: <FileCheck size={20} />,
    },
    {
      title: "Regulatory Compliance: Adherence to global healthcare guidelines and standards",
      icon: <ShieldCheck size={20} />,
    },
    {
      title: "Data Security: Strict confidentiality protocols and secure data handling practices",
      icon: <Lock size={20} />,
    },
    {
      title: "Continuous Training: Regular upskilling of teams to stay aligned with industry updates",
      icon: <BookOpen size={20} />,
    },
    {
      title: "Performance Monitoring: Measurable KPIs and regular reporting",
      icon: <BarChart3 size={20} />,
    },
  ];

  const titleAnim = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardAnim = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-20 bg-[#007682] text-white">

      {/* 🔥 Title */}
<motion.div
  variants={titleAnim}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="mb-6 text-center lg:text-left"
>

  {/* 🔹 Small Top Badge */}
  <div className="inline-block bg-white text-[#007682] px-5 py-1 rounded-full text-sm font-bold mb-4">
    Quality Policy
  </div>

  {/* 🔹 Main Title */}
  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
    Commitment to{" "}
    <span className="bg-white text-[#007682] px-4 py-1 rounded-md">
      Excellence
    </span>
  </h2>

</motion.div>

      {/* 🔥 Subtitle */}
      <motion.p
        variants={titleAnim}
        initial="hidden"
        whileInView="show"
        transition={{ delay: 0.1 }}
        className="max-w-3xl mx-auto lg:mx-0 text-gray-200 text-base sm:text-lg mb-10 text-center lg:text-left leading-relaxed"
      >
        Quality is not just a process at KatiQ Health—it is a continuous commitment embedded in every service we deliver.
      </motion.p>

      {/* 🔥 Intro Line */}
      <motion.p
        variants={titleAnim}
        initial="hidden"
        whileInView="show"
        transition={{ delay: 0.2 }}
        className="text-lg font-semibold mb-8 text-center lg:text-left"
      >
        We ensure:
      </motion.p>

      {/* 🔥 Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false }}
        className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        {points.map((point, index) => (
          <motion.div
            key={index}
            variants={cardAnim}
            className="group bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-5 hover:bg-white/20 transition duration-300 hover:-translate-y-1"
          >
            {/* Icon */}
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white text-[#007682] mb-4">
              {point.icon}
            </div>

            {/* Text */}
            <p className="text-sm sm:text-base font-medium leading-snug">
              {point.title}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* 🔥 Bottom Statement */}
      <motion.p
        variants={titleAnim}
        initial="hidden"
        whileInView="show"
        transition={{ delay: 0.3 }}
        className="mt-12 max-w-3xl mx-auto text-center text-gray-200 text-base sm:text-lg leading-relaxed"
      >
        Our quality assurance framework is designed to deliver consistent, reliable, and measurable outcomes for every client engagement.
      </motion.p>

    </section>
  );
}