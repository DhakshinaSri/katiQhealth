import { Link } from "react-router-dom";
import Logo from "@/assets/katiqlogo.png";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-700 py-12 border-t-6 border-[#604185]">

      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_2fr] gap-7 md:gap-28">

          {/* Brand */}
          <div className="space-y-4">
            <img src={Logo} alt="KK Technologies Logo" className="h-13 w-auto" />
            <p className="max-w-lg text-lg leading-relaxed text-gray-600 text-justify">
              KatiQ Health is a Dubai-based healthcare operations partner dedicated to 
              helping providers deliver better patient care through efficient, accurate, 
              and reliable back-end support services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 mt-6 md:mt-10">
            <h3 className="text-[#604185] text-lg font-bold">
              Quick Links
            </h3>

            <div className="flex flex-col space-y-2 text-lg">
              <Link to="/" className="hover:text-[#604185] transition whitespace-nowrap">› Home</Link>
              <Link to="/about" className="hover:text-[#604185] transition whitespace-nowrap">› About Us</Link>
              <Link to="/services" className="hover:text-[#604185] transition whitespace-nowrap">› Services</Link>
              <Link to="/contact" className="hover:text-[#604185] transition whitespace-nowrap">› Contact Us</Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4 mt-6 md:mt-10">
            <h3 className="text-[#604185] text-lg font-bold">
              Our Services
            </h3>

            <div className="grid gap-x-8 gap-y-2 text-lg">
              <Link to="/services" className="hover:text-[#604185] transition">Medical Coding</Link>
              <Link to="/services" className="hover:text-[#604185] transition">Medical Billing</Link>
              <Link to="/services" className="hover:text-[#604185] transition">Accounts Receivable Management</Link>
              <Link to="/services" className="hover:text-[#604185] transition">End-to-End Revenue Cycle Management</Link>
              <Link to="/services" className="hover:text-[#604185] transition">Compliance and Audit Support</Link>
            </div>
          </div>
        </div>

        {/* ================= DIVIDER ================= */}
        <div className="mt-12 border-t border-gray-200"></div>

        {/* ================= CONTACT STRIP ================= */}
        <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-lg">

          {/* Reach Us */}
          <div className="space-y-2">
            <h4 className="text-[#604185] font-medium">Reach Us</h4>
            <div className="flex items-center gap-3">
              <FaPhoneAlt className="text-[#604185]" />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-[#604185]" />
              <span>info@katiqhealth.in</span>
            </div>
          </div>

          {/* Our Presence */}
          <div className="space-y-2">
            <h4 className="text-[#604185] font-medium">Our Presence</h4>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#604185] mt-1 flex-shrink-0" />
                  <p className="text-gray-600 leading-relaxed">
                    Address
                  </p>
              </div>
          </div>

          {/* Our Office */}
          <div className="space-y-2">
            <h4 className="text-[#604185] font-medium">Business Hours</h4>

            <div className="flex items-start gap-3">
              <FaClock className="text-[#604185] mt-1" />
              <span className="text-gray-600">
                Monday – Saturday: 9:00 AM – 7:00 PM <br />
                Sunday: Closed
              </span>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="border-t border-gray-200 pt-6 text-center text-lg text-gray-500">
          © {new Date().getFullYear()} KatiQ Health. All rights reserved.
        </div>

      </div>
    </footer>
  );
}