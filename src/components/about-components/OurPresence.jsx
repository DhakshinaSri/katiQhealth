import { motion } from "framer-motion";

/* 🔹 Single Card */
function AwardCard({ description, bgColor }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative flex items-center justify-center w-56 h-56"
    >
      {/* 🔥 Rotating Background */}
      <motion.div
        className="absolute w-52 h-52 shadow-2xl rounded-lg"
        style={{ backgroundColor: `#${bgColor}` }}
        initial={{ rotate: 0, scale: 0.8 }}
        whileInView={{ rotate: 12, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* 🔥 Card */}
      <div className="relative bg-white shadow-2xl rounded-lg w-48 h-48 flex items-center justify-center text-center p-5 transition transform hover:-translate-y-2 hover:scale-105">
        <p className="text-base md:text-lg text-gray-700 font-semibold leading-snug whitespace-pre-line">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

/* 🔹 Main Section */
export default function OurPresence() {
  const features = [
    {
      description: `Headquarters: Dubai, UAE`,
      bgColor: "604185",
    },
    {
      description: `Delivery Centers:
Bengaluru, India
Noida, India`,
      bgColor: "007682",
    },
  ];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  return (
    <section className="w-full py-20 bg-[#CEDD8830]">

      {/* 🔥 TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16 px-4"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
          Our <span className="text-[#0D3B53]">Presence</span>
        </h2>

        {/* Optional underline */}
        <div className="w-20 h-1 bg-[#0D3B53] mx-auto mt-4 rounded"></div>
      </motion.div>

      {/* 🔥 Layout */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-16 px-6 lg:px-20">

        {/* 🔥 LEFT SIDE (2 Cards) */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-10"
        >
          {features.map((item, index) => (
            <AwardCard key={index} {...item} />
          ))}
        </motion.div>

        {/* 🔥 RIGHT SIDE (Big Text) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-xl text-center lg:text-left"
        >
          <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800 leading-relaxed">
            This global delivery model allows us to provide cost-effective services with high efficiency and extended operational coverage.
          </p>
        </motion.div>

      </div>
    </section>
  );
}