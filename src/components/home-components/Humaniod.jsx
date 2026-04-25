import { motion } from "framer-motion";
import Button from "@/components/common-components/Button";
import heroImage from "@/assets/humaniodImg.png";

export default function Humaniod() {
  return (
    <section className="w-full flex flex-col md:flex-row items-center justify-between px-6 md:px-30 py-20 bg-white overflow-hidden">
      
      {/* Left side - Text content */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        
        {/* Title */}
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
          className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold leading-tight text-[#604185]"
        >
          HUMANOID APPROACH <span className="text-black">(Human + Intelligent Systems)</span>
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
          className="text-gray-600 text-base md:text-lg max-w-lg text-justify"
        >
            At KatiQ Health, we follow a humanoid approach—a balanced integration 
            of human expertise and intelligent systems.<br />
            While technology enhances efficiency and speed, we believe that human 
            judgment is essential in healthcare operations. Our model ensures that 
            every process is supported by skilled professionals who validate, review, 
            and refine outcomes.
        </motion.p>
      </div>

      {/* Right side - Image and decorations */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
        viewport={{ amount: 0.3, once: true }}
        className="flex-1 flex justify-center mt-12 md:mt-0 relative"
      >
        <img
          src={heroImage}
          alt="AI Innovator"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
}
