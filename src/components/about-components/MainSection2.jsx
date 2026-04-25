import { motion } from "framer-motion";
import TargetImg from "@/assets/target.png"; // use your image path

export default function MakeSection2() {
  return (
    <motion.section
      className="w-full px-6 md:px-20 lg:px-32 py-10 bg-[#604185]"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "linear" }}
      viewport={{ amount: 0.2, once: true }}
    >
      <motion.div
        className="flex flex-col md:flex-row items-center gap-12"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "linear" }}
        viewport={{ amount: 0.3, once: true }}
      >
        {/* Left Description */}
        <div className="flex-1">
          <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed text-justify">
            Our workforce includes certified medical coders, experienced billing professionals, 
            trained medical scribes, and patient care specialists who bring both technical 
            knowledge and practical experience in healthcare systems.
          </p>
        </div>

        {/* Right Description */}
        <div className="flex-1 flex flex-col items-center md:items-start gap-6">

          {/* Target Image */}
          <img
            src={TargetImg}
            alt="Target Goal"
            className="w-36 sm:w-40 md:w-32 lg:w-36 h-auto"
          />

          <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed text-justify">
            We understand that every healthcare organization is unique. That’s why we 
            adopt a customized approach, aligning our services with the specific workflows, 
            compliance requirements, and operational goals of each client.
          </p>

        </div>
      </motion.div>
    </motion.section>
  );
}