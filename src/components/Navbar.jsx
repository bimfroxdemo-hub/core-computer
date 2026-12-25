import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/CC/3.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  /* ---------------- SCROLL EFFECT ---------------- */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* --------- CLOSE MOBILE MENU ON ROUTE CHANGE --------- */
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  /* --------- LOCK BODY SCROLL WHEN MENU OPEN --------- */
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)] border-b border-slate-200/60"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-[78px]">

            {/* LOGO */}
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Logo"
                className="w-36 sm:w-44 lg:w-48 object-contain"
              />
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((item) => {
                const active = location.pathname === item.path;

                return (
                  <Link key={item.path} to={item.path} className="relative group">
                    <span
                      className={`text-[14px] uppercase tracking-[1px] font-semibold transition ${
                        active
                          ? "text-blue-600"
                          : "text-gray-700 group-hover:text-black"
                      }`}
                    >
                      {item.name}
                    </span>

                    {/* Underline */}
                    <span
                      className={`absolute left-0 -bottom-2 h-[2px] bg-blue-600 rounded-full transition-all duration-300 ${
                        active
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* DESKTOP BUTTON */}
            <div className="hidden lg:block">
              <a
                href="https://wa.me/918905120550"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                Build PC
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
            />

            {/* DRAWER */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 w-[85%] sm:w-[380px] h-screen bg-white z-[100] shadow-2xl"
            >
              {/* TOP */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
                <img src={logo} alt="Logo" className="w-32" />

                <button
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>

              {/* LINKS */}
              <div className="px-6 py-8 flex flex-col gap-4">
                {navLinks.map((item) => {
                  const active = location.pathname === item.path;

                  return (
                    <Link key={item.path} to={item.path}>
                      <div
                        className={`px-5 py-4 rounded-xl text-[14px] uppercase tracking-[1px] font-semibold transition ${
                          active
                            ? "bg-blue-50 text-blue-600 border border-blue-100"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {item.name}
                      </div>
                    </Link>
                  );
                })}

                <a
                  href="https://wa.me/918905120550"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-center py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                >
                  Build Your PC
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}