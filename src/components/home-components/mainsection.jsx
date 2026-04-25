import { motion } from "framer-motion";
import Button from "@/components/common-components/Button";

export default function MainSection() {
  return (
    <section className="w-full px-6 md:px-30 py-20 bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row items-center gap-12">

        {/* Left Side - Title */}
        <div className="flex-1 space-y-6 text-left">

          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold leading-tight"
          >
            Redefining Healthcare Support with{" "}
            <span className="text-[#604185]">
              Intelligence and Accuracy
            </span>
          </motion.h2>

          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1.25 bg-[#604185] rounded"
          />
        </div>

        {/* Right Side - Description + Button */}
        <div className="flex-1 text-left">

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-gray-900 text-base md:text-lg text-justify"
          >
            KatiQ Health is a Dubai-based healthcare operations partner dedicated to 
            helping providers deliver better patient care through efficient, accurate, 
            and reliable back-end support services. With strategically established delivery 
            centers in Bengaluru and Noida, we provide scalable solutions tailored to 
            the evolving needs of global healthcare organizations.
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="mt-6"
          >
            <Button text="Our Services" to="/services" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}