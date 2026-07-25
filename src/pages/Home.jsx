import React, { useState, useEffect, useMemo, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";
import CountUp from "react-countup";

// Saare assets ek jagah
import pcimg from "../assets/homeimages/pcimg.png";
import cctvimg from "../assets/homeimages/cctvimg.png";
import serviceimg from "../assets/homeimages/serviceimg.png";

// Saare icons ek hi block mein (Duplicates removed)
import { 
  Users, 
  CheckCircle, 
  Clock, 
  Award, 
  ArrowRight, 
  Wrench, 
  Cpu, 
  Camera, 
  Wifi,
  ShieldCheck, 
  Truck, 
  Headphones, 
  Zap, 
  PackageCheck, 
  Star, 
  MapPin, 
  Plus, 
  Minus, 
  Check, 
  X,
  BookOpen, 
  Send, 
  Sparkles, 
  Layers, 
  RefreshCw, 
  Quote,
   Monitor
} from "lucide-react";

import { products } from "../data/products";
import homeImages from "../data/homeImages";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";
import Features from "../components/Features";

/* ===================== DATA / HELPERS ===================== */
const CATS = [
  { key: "processor", label: "Processors", icon: Cpu },
  { key: "motherboard", label: "Motherboards", icon: Layers },
  { key: "ram", label: "RAM", icon: Zap },
  { key: "ssd", label: "SSD", icon: HardDriveIcon },
  { key: "cctv", label: "CCTV", icon: Camera },
  { key:"monitor", label:"MONITOR",icon: Monitor}
];
function HardDriveIcon(p) { return <span {...p}>💾</span>; } // simple emoji fallback icon

const getFirst = (key) => (products[key] || []).find((p) => p.quantity > 0) || null;
const countInStock = (key) => (products[key] || []).filter((p) => p.quantity > 0).length;
const pad = (n) => String(n).padStart(2, "0");
const img = (k) => homeImages?.[k] || null;

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } };
const fadeIn = { hidden: { opacity: 0 }, show: { opacity: 1 } };
const stagger = { show: { transition: { staggerChildren: 0.1 } } };
const zoomIn = { hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1 } };

/* count-up */
function useCountUp(target, inView, dur = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf; const start = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      setVal(Math.floor(p * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, dur]);
  return val;
}

/* countdown */
function useCountdown() {
  const target = useMemo(() => {
    const now = new Date();
    const diff = (7 - now.getDay()) % 7 || 7;
    const t = new Date(now); t.setDate(now.getDate() + diff); t.setHours(23, 59, 59, 0);
    return t.getTime();
  }, []);
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, target - Date.now());
      setLeft({
        d: Math.floor(ms / 86400000), h: Math.floor((ms % 86400000) / 3600000),
        m: Math.floor((ms % 3600000) / 60000), s: Math.floor((ms % 60000) / 1000),
      });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [target]);
  return left;
}

/* ===================== STATIC CONTENT ===================== */
const BRANDS = ["Intel", "AMD", "Dahua", "CP Plus", "Logitech", "Ant Esports", "ADATA", "G.Skill", "ASUS", "Coconut", "Zebronics", "EVM"];

const SERVICES = [
  {
    icon: Cpu,
    title: "Motherboard Repairing",
    img: img("motherboard") || getFirst("processor")?.image,
    desc: "Chip-level motherboard repairing with proper diagnosis and genuine components.",
    points: [
      "Chip-level repair",
      "Power issue fix",
      "Short circuit solution"
    ]
  },
  {
    icon: Wrench,
    title: "Laptop Repairing",
    img: img("laptoprepair") || getFirst("displaymonitor")?.image,
    desc: "All brands laptop repair — hardware, software & performance issues solved.",
    points: [
      "Screen replacement",
      "Keyboard & battery fix",
      "Windows installation"
    ]
  },
  {
    icon: Wifi,
    title: "AMC Contract",
    img: img("amc") || getFirst("cctv")?.image,
    desc: "Annual Maintenance Contracts for offices, shops & institutions.",
    points: [
      "Regular servicing",
      "On-site support",
      "Priority service"
    ]
  },
  {
    icon: Camera,
    title: "CCTV Installation",
    img: img("cctv") || getFirst("cctv")?.image,
    desc: "HD CCTV installation with DVR/NVR setup and mobile monitoring.",
    points: [
      "Night vision camera",
      "Remote viewing",
      "Complete wiring setup"
    ]
  },
 
  {
    icon: Wrench,
    title: "Printer & Toner Service",
    img: img("printer") || getFirst("processor")?.image,
    desc: "Printer repairing, toner refilling & cartridge servicing available.",
    points: [
      "Toner refilling",
      "Cartridge repair",
      "Laser & inkjet support"
    ]
  },
];

const CORE_PLUS = ["100% genuine parts", "Expert tested build", "Free consultation", "Local after‑sales", "Transparent pricing", "Warranty claim help"];
const OTHERS_MINUS = ["Unknown / used parts", "No proper testing", "Hidden extra costs", "No local support", "Markup prices", "No after‑sales"];

const STEPS = [
  { icon: Headphones, t: "Consult", d: "Aapki zaroorat & budget samjhte hain — free expert advice." },
  { icon: Cpu, t: "Configure", d: "Best compatible parts select karte hain aapke use‑case ke liye." },
  { icon: Wrench, t: "Build", d: "Clean cable‑managed assembly + full testing & OS setup." },
  { icon: PackageCheck, t: "Deliver", d: "Surat me safe delivery + on‑site CCTV installation." },
];



const STATS = [
  { label: "Happy Clients", value: 500, suffix: "+", icon: Users },
  { label: "Repairs Done", value: 1200, suffix: "+", icon: CheckCircle },
  { label: "Years Experience", value: 10, suffix: "+", icon: Clock },
  { label: "Awards Won", value: 15, suffix: "+", icon: Award },
];

const VALUES = [
  { icon: ShieldCheck, t: "100% Genuine", d: "Sirf trusted brands, original box‑pack products." },
  { icon: Wrench, t: "Expert Build", d: "8+ saal ka experience har build & install me." },
  { icon: Truck, t: "Local Service", d: "Surat bhar me fast delivery & on‑site support." },
  { icon: Star, t: "Best Price", d: "Wholesale rates, transparent quotation." },
  { icon: Headphones, t: "After‑Sales", d: "Warranty claim & technical help, humse hi." },
  { icon: PackageCheck, t: "Tested & Ready", d: "Har PC stress‑tested, har CCTV configured." },
];

const TESTIMONIALS = [
{
    n: "Ayaz Mansuri",
    r: "Business Owner",
    t: "Their team is highly knowledgeable and responsive. They provide top-notch products and excellent support for all our IT and security needs. Highly recommended!"
},
  {
    n: "Riyaz Pinjari",
    r: "Laptop Repair Client",
    t: "Hey thanks buddy for solving my laptop problems. Nice buddy, superb nature and very good service."
  },
  {
    n: "Faiz Mansuri",
    r: "Customer",
    t: "Good shop. All accessories are available at reasonable prices."
  },
  {
    n: "Saqib Shaikh",
    r: "Customer",
    t: "Best product and service. Highly recommended 👍"
  },
  {
    n: "Javid Shaikh",
    r: "Customer",
    t: "Best computer & service shop in the area. Very satisfied with their work and support."
  }
];



const FAQS = [
  { q: "Kya aap custom gaming PC banate ho?", a: "Haan — aapke budget aur games ke hisaab se har part select karke fully tested PC deliver karte hain." },
  { q: "CCTV installation kitne time me hoti hai?", a: "Zyadatar home / shop setups same‑day complete ho jate hain, including mobile viewing setup." },
  { q: "Warranty kaise milti hai?", a: "Har product par brand warranty + humari free after‑sales technical support milti hai." },
  { q: "Kya Surat ke bahar service milti hai?", a: "Products pan‑India ship hote hain; installation service filhal Surat & nearby areas me hai." },
  { q: "Payment options kya hain?", a: "Cash, UPI, card aur bank transfer — sab accept karte hain. Quotation free hai." },
];



/* ===================== HOME ===================== */
const Home = () => {
  const [tab, setTab] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", need: "Custom PC", msg: "" });
  const cd = useCountdown();
  const statsRef = React.useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 });

  const flat = CATS.flatMap((c) =>
    (products[c.key] || []).filter((p) => p.quantity > 0).map((p) => ({ ...p, catKey: c.key }))
  );
  const shown = tab === "all" ? flat.slice(0, 10) : flat.filter((p) => p.catKey === tab).slice(0, 10);

  
  const cctvImg = getFirst("cctv")?.image;
  const hpImg = getFirst("headphones")?.image || cctvImg;
  const topPicks = ["processor", "ssd", "cctv"].map(getFirst).filter(Boolean);

  const trust = [
    { icon: ShieldCheck, t: "100% Genuine", s: "Trusted brands only" },
    { icon: Truck, t: "Surat Delivery", s: "Fast local service" },
    { icon: Headphones, t: "Expert Support", s: "Free consultation" },
  ];

  const submitQuote = (e) => {
    e.preventDefault();
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0ARequirement: ${form.need}%0AMessage: ${form.msg}`;
    window.open(`https://wa.me/918905120550?text=${text}`, "_blank");
  };

  /* ---------- reusable heading ---------- */
  const Heading = ({ eyebrow, title, sub, light }) => (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
      {eyebrow && (
        <span className={`inline-block text-[11px] uppercase tracking-widest font-bold px-4 py-2 shadow-sm ${light ? "bg-white text-sky-700" : "bg-sky-50 text-sky-700"}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-5 text-3xl md:text-4xl font-black tracking-tight ${light ? "text-white" : "text-gray-900"}`}>{title}</h2>
      {sub && <p className={`mt-3 text-sm ${light ? "text-white/80" : "text-gray-500"}`}>{sub}</p>}
    </motion.div>
  );

  return (
    <div className="bg-white overflow-x-hidden">
     <Helmet>
  <title>
    Core Computer & CCTV | Computer Shop, Laptop Repair & CCTV Installation Surat
  </title>

  <meta
    name="description"
    content="Core Computer & CCTV is the best computer shop in Surat for gaming PC builds, laptop repair, CCTV installation, computer accessories, networking, printers and IT solutions."
  />

  <meta
    name="keywords"
    content="Computer Shop Surat, Laptop Repair Surat, Gaming PC Surat, CCTV Installation Surat, CCTV Camera Dealer Surat, Computer Accessories Surat, Custom PC Build Surat, Motherboard Repair Surat, Printer Repair Surat"
  />

  <meta name="author" content="Core Computer & CCTV" />
  <meta name="robots" content="index, follow" />
  <meta name="language" content="English" />

  <link
    rel="canonical"
    href="https://yourdomain.com/"
  />

  {/* Open Graph */}
  <meta
    property="og:title"
    content="Core Computer & CCTV | Computer Shop in Surat"
  />

  <meta
    property="og:description"
    content="Gaming PC Build, Laptop Repair, CCTV Installation, Networking and Computer Accessories in Surat."
  />

  <meta
    property="og:image"
    content="https://yourdomain.com/og-home.jpg"
  />

  <meta
    property="og:url"
    content="https://yourdomain.com/"
  />

  <meta property="og:type" content="website" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="Core Computer & CCTV Surat"
  />

  <meta
    name="twitter:description"
    content="Best Computer Shop & CCTV Installation Services in Surat."
  />

  <meta
    name="twitter:image"
    content="https://yourdomain.com/og-home.jpg"
  />

  {/* Local SEO */}
  <meta name="geo.region" content="IN-GJ" />
  <meta name="geo.placename" content="Surat" />
  <meta name="geo.position" content="21.1702;72.8311" />
  <meta name="ICBM" content="21.1702,72.8311" />

  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ComputerStore",
      name: "Core Computer & CCTV",
      url: "https://yourdomain.com",
      telephone: "+918320534740",
      email: "corecomputer117@gmail.com",
      image: "https://yourdomain.com/logo.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "117 Vaibhav Lakshmi Shopping, Sangam Chokdi, Bhestan",
        addressLocality: "Surat",
        addressRegion: "Gujarat",
        postalCode: "395023",
        addressCountry: "IN"
      },
      openingHours: "Mo-Sa 09:00-21:00",
      priceRange: "₹₹"
    })}
  </script>
</Helmet>
      {/* HERO */}
      <Hero />

           {/* TRUST STRIP */}
      <section className="bg-sky-50">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 grid grid-cols-3 gap-3 sm:gap-6">
          {trust.map((x, i) => (
            <motion.div key={i} variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-sky-600 flex items-center justify-center shadow-sm shrink-0">
                <x.icon size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
              <div>
                <div className="text-[11px] sm:text-sm font-bold text-gray-900 leading-tight">{x.t}</div>
                <div className="text-[9px] sm:text-xs text-gray-500 leading-tight">{x.s}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>


         {/* TWO PROMO BANNERS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >

          {/* PC BUILD BANNER */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden bg-gradient-to-r from-sky-600 to-blue-700 p-6 sm:p-8 md:p-10 min-h-[220px] sm:min-h-[240px] md:min-h-[260px] flex items-center shadow-xl transition-all duration-300"
          >
            {/* Accent Line */}
            <div className="absolute left-0 top-0 h-full w-1 bg-white/40" />

            <div className="relative z-10 max-w-[60%] sm:max-w-[55%]">
              <span className="text-white text-[10px] sm:text-xs uppercase tracking-widest font-semibold border-b border-white/40 pb-1">
                Custom Build
              </span>

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
                Better Build,<br />Better Performance
              </h3>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 mt-4 sm:mt-6 px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-sky-700 text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition"
              >
                Shop Now <ArrowRight size={14} />
              </Link>
            </div>

            <img
              src={pcimg}
              alt="PC"
              className="absolute right-2 sm:right-6 bottom-0 h-[75%] sm:h-[85%] md:h-[90%] object-contain drop-shadow-2xl group-hover:scale-105 transition duration-500"
            />
          </motion.div>

          {/* SECURITY BANNER */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden bg-gray-900 p-6 sm:p-8 md:p-10 min-h-[220px] sm:min-h-[240px] md:min-h-[260px] flex items-center shadow-xl transition-all duration-300"
          >
            {/* Accent Line */}
            <div className="absolute left-0 top-0 h-full w-1 bg-sky-500" />

            <div className="relative z-10 max-w-[60%] sm:max-w-[55%]">
              <span className="text-sky-400 text-[10px] sm:text-xs uppercase tracking-widest font-semibold border-b border-sky-500 pb-1">
                Security
              </span>

              <h3 className="mt-4 sm:mt-5 text-xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
                Secure Every<br />Corner of Space
              </h3>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 mt-4 sm:mt-6 px-4 sm:px-6 py-2.5 sm:py-3 bg-sky-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest hover:bg-sky-700 transition"
              >
                Get Quote <ArrowRight size={14} />
              </Link>
            </div>

            {cctvImg && (
              <img
                src={cctvimg}
                alt="CCTV"
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 h-[65%] sm:h-[75%] md:h-[80%] object-contain drop-shadow-xl group-hover:scale-105 transition duration-500"
              />
            )}
          </motion.div>

        </motion.div>
      </section>

      {/* ===== NEW: CATEGORY SHOWCASE (6 big visual tiles) ===== */}
           <section className="bg-sky-50 py-14 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Heading eyebrow="Browse" title="Shop By Category" sub="Main categories — click to explore full stock" />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6"
          >
            {CATS.map((c) => {
              const first = getFirst(c.key);
              const n = countInStock(c.key);
              if (!first) return null;
              return (
                <motion.div
                  key={c.key}
                  variants={zoomIn}
                  whileHover={{ y: -8 }}
                  className="group relative h-[160px] sm:h-[220px] md:h-[260px] overflow-hidden shadow-md cursor-pointer"
                >
                  <img
                    src={first.image}
                    alt={c.label}
                    className="absolute inset-0 w-full h-full object-contain p-5 sm:p-7 md:p-8 bg-gradient-to-br from-white to-sky-100 group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-700/85 via-sky-600/20 to-transparent" />
                  <div className="absolute top-0 left-0 bg-sky-600 text-white text-[9px] sm:text-[10px] uppercase tracking-widest font-bold px-2.5 sm:px-3 py-1 sm:py-1.5">
                    {n} Items
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5 flex items-end justify-between">
                    <div>
                      <div className="text-white/80 text-[8px] sm:text-[10px] uppercase tracking-widest font-bold">
                        Explore
                      </div>
                      <h3 className="text-sm sm:text-xl md:text-2xl font-black uppercase text-white leading-tight">
                        {c.label}
                      </h3>
                    </div>
                    <span className="w-8 h-8 sm:w-10 sm:h-10 bg-white text-sky-700 flex items-center justify-center group-hover:bg-sky-700 group-hover:text-white transition shrink-0">
                      <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
                    </span>
                  </div>
                  <Link to="/products" className="absolute inset-0" aria-label={c.label} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <Heading title="Featured Products" sub="Hand‑picked from our main categories" />
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex flex-wrap justify-center gap-2">
          {[{ key: "all", label: "All" }, ...CATS].map((c) => (
            <motion.button key={c.key} whileTap={{ scale: 0.95 }} onClick={() => setTab(c.key)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition ${tab === c.key ? "bg-sky-600 text-white shadow-md" : "bg-sky-50 text-gray-600 hover:bg-sky-100"}`}>
              {c.label}
            </motion.button>
          ))}
        </motion.div>
        <motion.div layout className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}>
                <ProductCard product={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {shown.length === 0 && <p className="text-center text-gray-400 mt-10">No products in this category right now.</p>}
      </section>

      {/* ===== NEW: SERVICES WE OFFER (alternating detail) ===== */}
   <section className="relative overflow-hidden bg-white w-full py-24 md:py-32">

      {/* --- 1. ENHANCED TECH-SHAPE BACKGROUND ANIMATION --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 opacity-[0.05]" 
             style={{ backgroundImage: 'linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

        {/* Floating Square 1 (Top Left) */}
        <motion.div 
          animate={{ 
            rotate: [0, 90, 180, 270, 360],
            x: [0, 30, -30, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-10 left-[5%] w-64 h-64 border border-sky-200/40 z-0"
        />

        {/* Floating Square 2 (Bottom Right) */}
        <motion.div 
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.1, 1],
            x: [0, -50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 right-[5%] w-96 h-96 border border-blue-100/60 z-0"
        />

        {/* Animated Dashed Lines (Middle) */}
        <motion.div 
          animate={{ x: [-100, 100], opacity: [0, 0.5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-0 w-full h-[1px] bg-dashed border-t border-dashed border-sky-400/30 z-0"
        />

        {/* Pulsing Tech Blobs for Depth */}
        <div className="absolute top-1/4 right-[20%] w-72 h-72 bg-sky-100/50 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 left-[20%] w-80 h-80 bg-blue-50/60 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

          {/* ===== LEFT SIDE: TYPOGRAPHY ===== */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 lg:text-right lg:pr-10"
          >
            <span className="inline-block px-5 py-2 bg-blue-700 text-white text-[10px] font-black uppercase tracking-[5px] shadow-xl">
              What We Do
            </span>
            
            <h2 className="mt-7 text-[3.5rem] md:text-[5rem] font-black text-blue-900 leading-[0.85] tracking-tighter uppercase">
              LAPTOP <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '2px #2563eb' }}>REPAIR</span>
            </h2>
            
            <p className="mt-6 text-gray-600 text-base md:text-lg max-w-sm lg:ml-auto leading-relaxed font-medium italic">
              Motherboard chip-level repair, broken screen fix, keyboard replacement, data recovery — expert solutions.
            </p>
            
            <ul className="mt-10 space-y-4 lg:text-right">
              {["Motherboard Repair", "Screen Replacement", "Data Recovery"].map(p => (
                <li key={p} className="flex items-center gap-4 text-blue-900 font-black text-xs uppercase tracking-[2px] lg:justify-end group">
                  <div className="w-5 h-5 bg-sky-600 text-white flex items-center justify-center group-hover:bg-black transition-colors">
                    <Check size={12} strokeWidth={4} />
                  </div>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* ===== CENTER: FLOATING IMAGE ===== */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex-shrink-0"
          >
            {/* Background Glow Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] bg-sky-400/20 blur-[100px] -z-10" />
            
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src={serviceimg}
                alt="Laptop Repair Service"
                className="h-[280px] md:h-[320px] w-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.15)] relative z-10"
              />
              
              {/* Sharp Glassy Badge */}
              <div className="absolute -bottom-4 -right-4 bg-white/60 backdrop-blur-xl border border-white/60 p-6 shadow-2xl z-20">
                <span className="block text-[10px] text-blue-700 font-black uppercase tracking-[4px]">Certified</span>
                <span className="block text-2xl font-black text-blue-900 uppercase">Expert</span>
                <div className="absolute top-0 right-0 w-2 h-2 bg-blue-700" />
              </div>
            </motion.div>
          </motion.div>


          {/* ===== RIGHT SIDE: STATS & CTA ===== */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 lg:pl-10"
          >
            <div className="inline-flex gap-4 mb-8 bg-sky-50 p-4 border-l-4 border-blue-700">
              <div className="w-12 h-12 bg-blue-700 text-white flex items-center justify-center">
                <Wrench size={22} />
              </div>
              <div>
                <span className="block text-[10px] text-blue-600 font-black uppercase tracking-[3px]">Service Type</span>
                <span className="block text-lg font-black text-blue-900 uppercase">Hardware + Software</span>
              </div>
            </div>
            
            <h3 className="text-[2.5rem] font-black text-blue-900 leading-none uppercase tracking-tighter">
              Quick Fix. <br />
              <span className="text-sky-600">Genuine Parts.</span>
            </h3>
            
            {/* Glass Stats Grid (No Rounded) */}
            <div className="mt-10 grid grid-cols-2 gap-5">
              <div className="bg-white/40 backdrop-blur-md border border-white/60 p-6 shadow-sm group hover:bg-white transition-all">
                <span className="text-3xl font-black text-blue-700">500+</span>
                <span className="block text-[10px] text-gray-500 font-black uppercase tracking-widest mt-2">PC Repaired</span>
              </div>
              <div className="bg-white/40 backdrop-blur-md border border-white/60 p-6 shadow-sm group hover:bg-white transition-all">
                <span className="text-3xl font-black text-blue-700">SAME</span>
                <span className="block text-[10px] text-gray-500 font-black uppercase tracking-widest mt-2">Day Fix</span>
              </div>
            </div>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 mt-10 px-10 py-5 bg-blue-700 text-white text-[11px] font-black uppercase tracking-[5px] hover:bg-black transition-all shadow-xl shadow-blue-200"
            >
              Get Service Now <ArrowRight size={18} />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>

      {/* HOW IT WORKS */}
      <section className="bg-sky-50 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Heading eyebrow="Our Process" title="How It Works" />
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -8 }} className="relative bg-white p-8 shadow-md">
                <span className="absolute top-0 right-0 text-5xl font-black text-sky-100 px-3 select-none">{i + 1}</span>
                <div className="w-14 h-14 bg-sky-600 text-white flex items-center justify-center shadow-md"><s.icon size={26} /></div>
                <h3 className="mt-5 text-lg font-black uppercase tracking-wide text-gray-900">{s.t}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.d}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TOP PICKS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 flex items-center gap-3"><Zap className="text-sky-500" size={26} /> Top Picks</h2>
          <Link to="/products" className="text-xs font-bold uppercase tracking-widest text-sky-600 hover:text-sky-700">View All →</Link>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {topPicks.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

       {/* --- COMPACT PREMIUM STATS --- */}
      <section ref={statsRef} className="relative bg-gradient-to-r from-sky-500 to-blue-700 overflow-hidden py-16 md:py-20">

        {/* Subtle background shapes only */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-[60px]" />
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-blue-300/20 rounded-full blur-[60px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 text-white text-[10px] font-black uppercase tracking-[4px]">
              Our Impact
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-black text-white tracking-tight">
              Numbers That <span className="text-sky-200">Speak</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {STATS.map((s, i) => (
              <StatBox key={i} {...s} inView={statsInView} />
            ))}
          </div>
        </div>
      </section>

       {/* WHY CHOOSE US — PREMIUM GLASS SHARP */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-blue-50/40 to-white py-28">

        {/* Animated background shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -left-20 w-[28rem] h-[28rem] bg-gradient-to-br from-sky-200/40 to-blue-200/20 rounded-full blur-[100px] animate-[float_20s_ease-in-out_infinite]" />
          <div className="absolute -bottom-20 -right-20 w-[32rem] h-[32rem] bg-gradient-to-tl from-blue-200/30 to-sky-100/20 rounded-full blur-[90px] animate-[float_25s_ease-in-out_infinite_reverse]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[20rem] bg-gradient-to-r from-blue-100/30 via-sky-100/20 to-transparent rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-blue-700 text-white text-[10px] font-black uppercase tracking-[5px] shadow-lg">
              Our Promise
            </span>
            <h2 className="mt-6 text-2xl md:text-4xl font-black text-blue-900 tracking-tight leading-[0.9]">
              WHY CHOOSE 
              <span className="text-blue-600"> CORE</span>
            </h2>
            <p className="mt-4 text-gray-500 text-sm md:text-base">Quality, trust & service — sab ek hi jagah</p>
          </div>

          <motion.div 
            variants={stagger} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }} 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {VALUES.map((v, i) => (
              <motion.div 
                key={i} 
                variants={fadeUp} 
                whileHover={{ y: -10 }} 
                className="relative bg-white/50 backdrop-blur-xl border border-white/60 p-8 shadow-xl shadow-blue-100/20 hover:shadow-2xl hover:shadow-blue-200/30 transition-all duration-300 overflow-hidden group"
              >
                {/* Sharp accent line top */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-600 to-sky-400" />

                {/* Icon — sharp gradient box */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-sky-600 text-white flex items-center justify-center shadow-xl shadow-blue-600/20">
                  <v.icon size={28} strokeWidth={2.5} />
                </div>

                <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-gray-900 leading-tight">
                  {v.t}
                </h3>

                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  {v.d}
                </p>

                {/* Bottom decorative number */}
                <span className="absolute -bottom-2 -right-2 text-[8rem] font-black text-blue-50/50 leading-none select-none pointer-events-none">
                  {pad(i + 1)}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    

   {/* TESTIMONIALS - PREMIUM GLASSY TECH DESIGN */}
<section className="relative bg-white py-28 overflow-hidden">
  
  {/* --- Background Decorations --- */}
  <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
       style={{ backgroundImage: 'radial-gradient(#0ea5e9 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
  
  <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
    
    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
      <div className="max-w-xl">
        <span className="text-sky-600 font-black uppercase tracking-[6px] text-xs">Testimonials</span>
        <h2 className="mt-4 text-2xl md:text-4xl font-black text-gray-900 uppercase leading-none tracking-tighter">
          What Our <span className="text-sky-600">Clients</span> Say
        </h2>
      </div>
      <div className="flex items-center gap-4 bg-sky-50 px-6 py-4 border-l-4 border-sky-600">
         <div className="text-right">
            <p className="text-sm font-black text-gray-900 uppercase leading-none">4.9 / 5.0</p>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1 text-nowrap">Average Customer Rating</p>
         </div>
         <div className="flex gap-0.5 text-amber-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
         </div>
      </div>
    </div>

    <motion.div 
      variants={stagger} 
      initial="hidden" 
      whileInView="show" 
      viewport={{ once: true }} 
      className="grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      {TESTIMONIALS.map((t, i) => (
        <motion.div 
          key={i} 
          variants={fadeUp} 
          whileHover={{ y: -10 }} 
          className="group relative bg-white border border-gray-100 p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] flex flex-col transition-all duration-500"
        >
          {/* Top Sharp Accent Box */}
          <div className="absolute top-0 right-0 w-12 h-12 bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-all duration-500">
             <Quote size={20} strokeWidth={3} fill="currentColor" className="opacity-20" />
          </div>

          {/* Ratings */}
          <div className="flex gap-1 text-amber-400 mb-8">
            {[...Array(5)].map((_, j) => (
              <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
            ))}
          </div>

          {/* Review Text */}
          <p className="text-gray-600 text-lg leading-relaxed italic flex-1 relative z-10">
            “{t.t}”
          </p>

          {/* Client Info */}
          <div className="mt-10 pt-8 border-t border-gray-50 flex items-center gap-4">
             <div className="w-12 h-12 bg-sky-600 text-white flex items-center justify-center font-black text-lg shadow-lg">
                {t.n.charAt(0)}
             </div>
             <div>
                <div className="text-sm font-black text-gray-900 uppercase tracking-tight">{t.n}</div>
                <div className="text-[10px] text-sky-600 font-bold uppercase tracking-widest mt-1">{t.r}</div>
             </div>
          </div>

          {/* Bottom Hover Line */}
          <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-sky-600 group-hover:w-full transition-all duration-500" />
        </motion.div>
      ))}
    </motion.div>

    {/* Verified Badge */}
    <div className="mt-16 flex justify-center">
       <div className="flex items-center gap-3 text-gray-400">
          <ShieldCheck size={18} className="text-sky-500" />
          <span className="text-[10px] font-black uppercase tracking-[3px]">Verified Google & Local Reviews</span>
       </div>
    </div>
  </div>
</section>

      

      
      
      {/* ===== NEW: FREE QUOTE FORM (borderless filled inputs) ===== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 py-20">
        <div className="absolute -left-20 -top-20 w-80 h-80 bg-white/10" />
        <div className="absolute -right-16 bottom-0 w-64 h-64 bg-white/10" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="inline-block bg-white/15 text-white text-[11px] uppercase tracking-widest font-bold px-4 py-2 flex items-center gap-2 w-fit"><Sparkles size={14} /> Free Quote</span>
            <h2 className="mt-5 text-3xl md:text-4xl font-black text-white leading-tight">Tell Us What You Need</h2>
            <p className="mt-4 text-white/80">Form bharo — hum WhatsApp par best quote & suggestion bhejte hain, bilkul free.</p>
            <ul className="mt-6 space-y-3">
              {["No spam, no obligation", "Reply within minutes", "Expert recommendation"].map((x, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white"><span className="w-6 h-6 bg-white text-sky-600 flex items-center justify-center shrink-0"><Check size={14} /></span>{x}</li>
              ))}
            </ul>
          </motion.div>

          <motion.form initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onSubmit={submitQuote} className="bg-white p-7 md:p-8 shadow-2xl space-y-4">
            <div>
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-500">Your Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none focus:bg-white focus:shadow-md transition" placeholder="e.g. Rahul" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-500">Phone / WhatsApp</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none focus:bg-white focus:shadow-md transition" placeholder="10‑digit number" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-500">Requirement</label>
              <select value={form.need} onChange={(e) => setForm({ ...form, need: e.target.value })}
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none focus:bg-white focus:shadow-md transition">
                {["Custom PC", "CCTV Installation", "Repair / Service", "Accessories", "AMC Plan", "Other"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest font-bold text-gray-500">Message (optional)</label>
              <textarea rows={3} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })}
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none focus:bg-white focus:shadow-md transition resize-none" placeholder="Budget, use‑case, etc." />
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-sky-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-sky-700 transition shadow-md">
              <Send size={15} /> Get Free Quote
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sky-50 py-20">
        <div className="max-w-3xl mx-auto px-6">
          <Heading title="Frequently Asked" />
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className={`shadow-sm transition-colors ${open ? "bg-white" : "bg-white/70 hover:bg-white"}`}>
                  <button onClick={() => setOpenFaq(open ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                    <span className="text-sm md:text-base font-bold text-gray-900">{f.q}</span>
                    <span className="w-8 h-8 bg-sky-600 text-white flex items-center justify-center shrink-0">{open ? <Minus size={16} /> : <Plus size={16} />}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      

      {/* FINAL CTA */}
      {/* BUILD PC CTA STRIP */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-sky-50 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h3 className="text-3xl md:text-4xl font-black text-gray-900">Build Your Dream PC</h3>
            <p className="mt-3 text-gray-500 max-w-md">Gaming, editing, trading ya office — hum banayenge aapke budget aur zaroorat ke hisaab se.</p>
          </div>
          <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="https://wa.me/918905120550" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-sky-600 text-white font-bold uppercase tracking-widest hover:bg-sky-700 transition whitespace-nowrap shadow-md">Start Building <ArrowRight size={18} /></motion.a>
        </motion.div>
      </section>
    </div>
  );
};

/* animated stat box */
const StatBox = ({ value, suffix, label, inView }) => {
  const n = useCountUp(value, inView);
  return (
    <motion.div whileHover={{ y: -6 }} className="bg-white/10 px-6 py-8 text-center backdrop-blur-sm">
      <div className="text-4xl md:text-5xl font-black text-white">{n}{suffix}</div>
      <div className="mt-2 text-[11px] md:text-xs uppercase tracking-widest text-white/80 font-semibold">{label}</div>
    </motion.div>
  );
};

export default Home;