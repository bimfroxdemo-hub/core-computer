import { motion } from "framer-motion";
import heroimg1 from "../assets/CC/heroimgbg.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 sm:pt-20 overflow-hidden bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-700">

      {/* MAIN CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 min-h-screen flex items-center">

        <div className="grid lg:grid-cols-2 items-center gap-10 w-full">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2  bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm">
               Premium Computer Repair & CCTV Installation Services
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-white">
              Core Computer
              <br />
              <span className="text-blue-900">
                & CCTV Solutions
              </span>
            </h1>

            <p className="mt-6 text-white/80 text-base sm:text-lg md:text-xl max-w-xl">
              Computer Repair • PC Build • Gaming Setup • CCTV Installation
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <a
                href="tel:+918320534740"
                className="px-7 py-3.5  bg-blue-600 text-white font-semibold hover:scale-105 transition-all"
              >
                Call Now
              </a>

              <button
                onClick={() => (window.location.href = "/contact")}
                className="px-7 py-3.5  border border-white/30 bg-white/10 backdrop-blur-md text-white hover:scale-105 transition-all"
              >
                Contact Us
              </button>
            </div>
          </motion.div>

          {/* RIGHT IMAGE + CENTER CIRCLE */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-[700px] flex justify-center items-center">

              {/* DARK CENTER CIRCLE (BEHIND IMAGE) */}
              <div className="absolute w-[300px] h-[300px] sm:w-[470px] sm:h-[470px] bg-blue-950/30 rounded-full pointer-events-none" />

              {/* IMAGE */}
              <img
                src={heroimg1}
                alt="Core Computer"
                className="relative z-10 w-full max-w-[600px] object-contain"
              />

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}