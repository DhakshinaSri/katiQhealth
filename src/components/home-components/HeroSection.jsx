import { motion } from "framer-motion";
import BgImage from "@/assets/heroImg1.jpg"; 

export default function HeroSection() {
  return (
    <section
      className="w-full relative bg-fixed bg-center bg-cover border-b-5 border-[#007682]"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative flex items-center justify-center px-6 md:px-20 lg:px-32 py-28">
        <div className="flex flex-col items-center text-center max-w-4xl">

          <motion.h2
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-300 pb-6"
          >
            KatiQ Health
          </motion.h2>

          <motion.h2
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-white text-xl sm:text-2xl md:text-5xl text-center pb-8 font-bold"
          >
            Precision in Healthcare Operations. Powered by Expertise.
          </motion.h2>
        </div>
      </div>
    </section>
  );
}