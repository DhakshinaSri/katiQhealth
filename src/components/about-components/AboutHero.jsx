import { motion } from "framer-motion";
import AnimatedBackground from "@/components/common-components/WaveBackground";

export default function AboutHero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <AnimatedBackground className="w-full px-6 sm:px-10 lg:px-20 py-24 opacity-70" dark={false}>

      <div className="max-w-4xl mx-auto text-center">

        {/* 🔥 Title */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800"
        >
          Who We Are
        </motion.h1>

        {/* 🔥 Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.1 }}
          className="mt-6 text-lg sm:text-xl text-black leading-relaxed font-semibold"
        >
          KatiQ Health is built on the foundation of trust, expertise, and operational excellence. Headquartered in Dubai, we serve healthcare organizations across multiple regions, supported by highly skilled teams operating from our delivery centers in Bengaluru and Noida.
        </motion.p>

      </div>

    </AnimatedBackground>
  );
}