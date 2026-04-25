import {
  FaHospital,
  FaTasks,
  FaChartLine,
  FaUserCheck,
  FaCheckCircle
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhatWeDo() {

  const industries = [
    { name: "Streamlined healthcare operations", icon: <FaHospital /> },
    { name: "Reduced administrative burden", icon: <FaTasks /> },
    { name: "Improved revenue cycle performance", icon: <FaChartLine /> },
    { name: "Enhanced patient engagement", icon: <FaUserCheck /> },
    { name: "Consistent quality and compliance", icon: <FaCheckCircle /> },
  ];

  return (
    <section className="py-20 px-6 lg:px-20 bg-[#007682]">
      
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-5xl font-bold mb-2 text-white">
          What We Deliver
        </h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {industries.map((industry, index) => (
          <motion.div
            key={index}
            initial={{ scale: 1.2, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 0.6, 
              ease: "easeOut", 
              delay: index * 0.2
            }}
            viewport={{ once: false, amount: 0.3 }}
            className="bg-gray-100 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-md transition"
          >

            {/* Icon */}
            <div className="bg-[#604185] p-4 rounded-xl shadow-sm mb-4 text-3xl text-white">
              {industry.icon}
            </div>

            {/* Text */}
            <h3 className="font-semibold text-gray-700 text-sm lg:text-lg leading-snug">
              {industry.name}
            </h3>

          </motion.div>
        ))}
      </div>

    </section>
  );
}