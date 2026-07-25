import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

        {/* ================= TOP SECTION ================= */}
        <div className="grid lg:grid-cols-12 gap-12 border-b border-white/10 pb-14">

          {/* LEFT - BRAND */}
          <div className="lg:col-span-5">
            <p className="text-[10px] uppercase tracking-[5px] text-sky-400 font-semibold">
              Core Computer & CCTV
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold leading-tight mt-5">
              Computer & CCTV <br />
              Solutions
            </h2>

            <p className="text-sm text-gray-400 leading-7 mt-6 max-w-md">
              Professional computer repair, custom PC builds, gaming setups 
              and CCTV installation services in Surat since 2010.
            </p>

            {/* Clickable Contact Button */}
            <Link 
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 duration-300 px-7 py-3 text-sm font-medium rounded-xl"
            >
              Contact Now <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* SERVICES */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-medium mb-6">Services</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <Link to="/services" className="block hover:text-white duration-300">Laptop Repair</Link>
              <Link to="/services" className="block hover:text-white duration-300">Motherboard Repair</Link>
              <Link to="/services" className="block hover:text-white duration-300">CCTV Installation</Link>
              <Link to="/services" className="block hover:text-white duration-300">Gaming PC Build</Link>
              <Link to="/services" className="block hover:text-white duration-300">AMC Contract</Link>
            </div>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-medium mb-6">Company</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <Link to="/about" className="block hover:text-white duration-300">About Us</Link>
              <Link to="/products" className="block hover:text-white duration-300">Products</Link>
              <Link to="/contact" className="block hover:text-white duration-300">Contact</Link>
              <Link to="/services" className="block hover:text-white duration-300">Services</Link>
            </div>
          </div>

          {/* CONTACT */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-medium mb-6">Contact</h3>
            <div className="space-y-5">

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-11 h-11 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg">
                  <Phone size={16} />
                </div>
                <div>
                  <a href="tel:+918320534740" className="text-sm text-gray-300 hover:text-white">
                    +91 83205 34740
                  </a>
                  <p className="text-sm text-gray-500 mt-1">WhatsApp: 89051 20550</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-11 h-11 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg">
                  <Mail size={16} />
                </div>
                <div>
                  <a href="mailto:corecomputer117@gmail.com" className="text-sm text-gray-300 hover:text-white break-all">
                    corecomputer117@gmail.com
                  </a>
                </div>
              </div>

              {/* Clickable Address (Google Maps) */}
              <div className="flex gap-4">
                <div className="w-11 h-11 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg">
                  <MapPin size={16} />
                </div>
                <div>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=117+Vaibhav+Lakshmi+Shopping+Sangam+Chokdi+Bhestan+Surat+Gujarat" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-white leading-6"
                  >
                    117 Vaibhav Lakshmi Shopping,<br />
                    Sangam Chokdi, Bhestan, Surat
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Core Computer & CCTV. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-xs text-gray-500">
            <Link to="/about" className="hover:text-white duration-300">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white duration-300">Terms of Service</Link>
            <Link to="/contact" className="hover:text-white duration-300">Support</Link>
          </div>

        </div>

      </div>
    </footer>
  );
}