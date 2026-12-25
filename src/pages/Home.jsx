import {
  useState,
  useEffect,
  useMemo,
  useRef,
} from "react";

import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useInView,
} from "framer-motion";

import {
  Users,
  CheckCircle,
  Clock,
  Award,
  ArrowRight,
  Wrench,
  Cpu,
  Camera,
  ShieldCheck,
  Truck,
  Headphones,
  Zap,
  PackageCheck,
  Star,
  Plus,
  Minus,
  Check,
  Send,
  Sparkles,
  Layers,
  Quote,
  Monitor,
  HardDrive,
  RefreshCw,
} from "lucide-react";

import pcimg from "../assets/homeimages/pcimg.png";
import cctvimg from "../assets/homeimages/cctvimg.png";
import serviceimg from "../assets/homeimages/serviceimg.png";

import useProductGroups from "../hooks/useProductGroups.js";

import {
  PLACEHOLDER_IMAGE,
} from "../lib/productValidation.js";

import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";

/* ==========================================
   CATEGORIES
========================================== */

const CATS = [
  {
    key: "processor",
    label: "Processors",
    icon: Cpu,
  },
  {
    key: "motherboard",
    label: "Motherboards",
    icon: Layers,
  },
  {
    key: "ram",
    label: "RAM",
    icon: Zap,
  },
  {
    key: "ssd",
    label: "SSD",
    icon: HardDrive,
  },
  {
    key: "cctv",
    label: "CCTV",
    icon: Camera,
  },
  {
    key: "monitor",
    label: "Monitor",
    icon: Monitor,
  },
];

/* ==========================================
   ANIMATION HELPERS
========================================== */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const zoomIn = {
  hidden: {
    opacity: 0,
    scale: 0.92,
  },
  show: {
    opacity: 1,
    scale: 1,
  },
};

const pad = (number) =>
  String(number).padStart(2, "0");

function handleImageError(event) {
  if (
    event.currentTarget.src !== PLACEHOLDER_IMAGE
  ) {
    event.currentTarget.src = PLACEHOLDER_IMAGE;
  }
}

/* ==========================================
   COUNT-UP
========================================== */

function useCountUp(target, inView, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame;
    const start = performance.now();

    const step = (time) => {
      const progress = Math.min(
        1,
        (time - start) / duration
      );

      setValue(Math.floor(progress * target));

      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [inView, target, duration]);

  return value;
}

/* ==========================================
   STATIC CONTENT
========================================== */

const TRUST = [
  {
    icon: ShieldCheck,
    t: "100% Genuine",
    s: "Trusted brands only",
  },
  {
    icon: Truck,
    t: "Surat Delivery",
    s: "Fast local service",
  },
  {
    icon: Headphones,
    t: "Expert Support",
    s: "Free consultation",
  },
];

const STEPS = [
  {
    icon: Headphones,
    t: "Consult",
    d: "We understand your needs & budget — free expert advice.",
  },
  {
    icon: Cpu,
    t: "Configure",
    d: "We pick the best compatible parts for your use case.",
  },
  {
    icon: Wrench,
    t: "Build",
    d: "Clean cable-managed assembly + full testing & OS setup.",
  },
  {
    icon: PackageCheck,
    t: "Deliver",
    d: "Surat me safe delivery + on-site CCTV installation.",
  },
];

const STATS = [
  {
    label: "Happy Clients",
    value: 500,
    suffix: "+",
    icon: Users,
  },
  {
    label: "Repairs Done",
    value: 1200,
    suffix: "+",
    icon: CheckCircle,
  },
  {
    label: "Years Experience",
    value: 10,
    suffix: "+",
    icon: Clock,
  },
  {
    label: "Awards Won",
    value: 15,
    suffix: "+",
    icon: Award,
  },
];

const VALUES = [
  {
    icon: ShieldCheck,
    t: "100% Genuine",
    d: "Only trusted brands, original box-pack products.",
  },
  {
    icon: Wrench,
    t: "Expert Build",
    d: "8+ years of experience in every build & install.",
  },
  {
    icon: Truck,
    t: "Local Service",
    d: "Fast delivery & on-site support across Surat.",
  },
  {
    icon: Star,
    t: "Best Price",
    d: "Wholesale rates, transparent quotation.",
  },
  {
    icon: Headphones,
    t: "After-Sales",
    d: "Warranty claims & technical help, all from us.",
  },
  {
    icon: PackageCheck,
    t: "Tested & Ready",
    d: "Har PC stress-tested, har CCTV configured.",
  },
];

const TESTIMONIALS = [
  {
    n: "Ayaz Mansuri",
    r: "Business Owner",
    t: "Their team is highly knowledgeable and responsive. They provide top-notch products and excellent support for all our IT and security needs. Highly recommended!",
  },
  {
    n: "Riyaz Pinjari",
    r: "Laptop Repair Client",
    t: "Hey thanks buddy for solving my laptop problems. Nice buddy, superb nature and very good service.",
  },
  {
    n: "Faiz Mansuri",
    r: "Customer",
    t: "Good shop. All accessories are available at reasonable prices.",
  },
  {
    n: "Saqib Shaikh",
    r: "Customer",
    t: "Best product and service. Highly recommended 👍",
  },
  {
    n: "Javid Shaikh",
    r: "Customer",
    t: "Best computer & service shop in the area. Very satisfied with their work and support.",
  },
];

const FAQS = [
  {
    q: "Do you build custom gaming PCs?",
    a: "Yes — we select every part to fit your budget and games, and deliver a fully tested PC.",
  },
  {
    q: "How long does CCTV installation take?",
    a: "Most home / shop setups are completed the same day, including mobile viewing setup.",
  },
  {
    q: "How does the warranty work?",
    a: "Every product comes with the brand warranty plus our free after-sales technical support.",
  },
  {
    q: "Do you serve areas outside Surat?",
    a: "Products ship pan-India; installation service is currently available in Surat & nearby areas.",
  },
  {
    q: "What payment options do you accept?",
    a: "Cash, UPI, card and bank transfer — we accept all. Quotations are free.",
  },
];

/* ==========================================
   REUSABLE HEADING
========================================== */

function Heading({
  eyebrow,
  title,
  sub,
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-14 text-center"
    >
      {eyebrow && (
        <span
          className={`inline-block px-4 py-2 text-[11px] font-bold uppercase tracking-widest shadow-sm ${light
            ? "bg-white text-sky-700"
            : "bg-sky-50 text-sky-700"
            }`}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className={`mt-5 text-3xl font-black tracking-tight md:text-4xl ${light ? "text-white" : "text-gray-900"
          }`}
      >
        {title}
      </h2>

      {sub && (
        <p
          className={`mt-3 text-sm ${light
            ? "text-white/80"
            : "text-gray-500"
            }`}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}

/* ==========================================
   ANIMATED STAT
========================================== */

function StatBox({
  value,
  suffix,
  label,
  inView,
}) {
  const number = useCountUp(value, inView);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white/10 px-6 py-8 text-center backdrop-blur-sm"
    >
      <div className="text-4xl font-black text-white md:text-5xl">
        {number}
        {suffix}
      </div>

      <div className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-white/80 md:text-xs">
        {label}
      </div>
    </motion.div>
  );
}

/* ==========================================
   HOME
========================================== */

export default function Home() {
  const {
    products,
    loading: productsLoading,
    error: productsError,
    refresh: refreshProducts,
  } = useProductGroups();

  const [tab, setTab] = useState("all");
  const [openFaq, setOpenFaq] = useState(0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    need: "Custom PC",
    msg: "",
  });

  const statsRef = useRef(null);

  const statsInView = useInView(statsRef, {
    once: true,
    amount: 0.4,
  });

  // Build category tiles from visible, in-stock DB products.
  const categoryTiles = useMemo(
    () =>
      CATS.map((category) => {
        const available = (
          products[category.key] || []
        ).filter(
          (product) =>
            product.visible !== false &&
            product.quantity > 0
        );

        return {
          ...category,
          first: available[0] || null,
          count: available.length,
        };
      }).filter((category) => category.first),
    [products]
  );

  // Featured products keep your existing six categories.
  const flat = useMemo(
    () =>
      CATS.flatMap((category) =>
        (products[category.key] || [])
          .filter(
            (product) =>
              product.visible !== false &&
              product.quantity > 0
          )
          .map((product) => ({
            ...product,
            catKey: category.key,
          }))
      ),
    [products]
  );

  const shown = useMemo(() => {
    const selected =
      tab === "all"
        ? flat
        : flat.filter(
          (product) => product.catKey === tab
        );

    return selected.slice(0, 10);
  }, [flat, tab]);

  const topPicks = useMemo(
    () =>
      ["processor", "ssd", "cctv"]
        .map((key) =>
          (products[key] || []).find(
            (product) =>
              product.visible !== false &&
              product.quantity > 0
          )
        )
        .filter(Boolean),
    [products]
  );

  const siteOrigin = "https://www.corecomputercctv.in";

  function submitQuote(event) {
    event.preventDefault();

    const text = [
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Requirement: ${form.need}`,
      `Message: ${form.msg.trim()}`,
    ].join("\n");

    window.open(
      `https://wa.me/918905120550?text=${encodeURIComponent(
        text
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="overflow-x-hidden bg-white">
      <Helmet>
        <title>
          Core Computer & CCTV | Computer Shop,
          Laptop Repair & CCTV Installation Surat
        </title>

        <meta
          name="description"
          content="Core Computer & CCTV in Surat for gaming PC builds, laptop repair, CCTV installation, computer accessories, networking, printers and IT solutions."
        />

        <meta
          name="keywords"
          content="Computer Shop Surat, Laptop Repair Surat, Gaming PC Surat, CCTV Installation Surat, CCTV Camera Dealer Surat, Computer Accessories Surat, Custom PC Build Surat, Motherboard Repair Surat, Printer Repair Surat"
        />

        <meta
          name="author"
          content="Core Computer & CCTV"
        />

        <meta name="robots" content="index, follow" />

        <meta name="language" content="English" />

        <link
          rel="canonical"
          href={`${siteOrigin}/`}
        />

        <meta
          property="og:title"
          content="Core Computer & CCTV | Computer Shop in Surat"
        />

        <meta
          property="og:description"
          content="Gaming PC Build, Laptop Repair, CCTV Installation, Networking and Computer Accessories in Surat."
        />

        <meta
          property="og:url"
          content={`${siteOrigin}/`}
        />

        <meta property="og:type" content="website" />

        <meta
          name="twitter:card"
          content="summary"
        />

        <meta
          name="twitter:title"
          content="Core Computer & CCTV Surat"
        />

        <meta
          name="twitter:description"
          content="Computer products, laptop repair and CCTV installation services in Surat."
        />

        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Surat" />

        <meta
          name="geo.position"
          content="21.1702;72.8311"
        />

        <meta
          name="ICBM"
          content="21.1702,72.8311"
        />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ComputerStore",
            name: "Core Computer & CCTV",
            url: siteOrigin,
            telephone: "+918320534740",
            email: "corecomputer117@gmail.com",
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "117 Vaibhav Lakshmi Shopping, Sangam Chokdi, Bhestan",
              addressLocality: "Surat",
              addressRegion: "Gujarat",
              postalCode: "395023",
              addressCountry: "IN",
            },
            openingHours: "Mo-Sa 09:00-21:00",
            priceRange: "₹₹",
          })}
        </script>
      </Helmet>

      {/* HERO */}
      <Hero />

      {/* TRUST STRIP */}
      <section className="bg-sky-50">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto grid max-w-7xl grid-cols-3 gap-3 px-4 py-6 sm:gap-6 sm:px-6 sm:py-8 lg:px-10"
        >
          {TRUST.map((item) => (
            <motion.div
              key={item.t}
              variants={fadeUp}
              className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white text-sky-600 shadow-sm sm:h-12 sm:w-12 rounded-xl">
                <item.icon
                  size={20}
                  className="sm:h-[22px] sm:w-[22px]"
                />
              </div>

              <div>
                <div className="text-[11px] font-bold leading-tight text-gray-900 sm:text-sm">
                  {item.t}
                </div>

                <div className="text-[9px] leading-tight text-gray-500 sm:text-xs">
                  {item.s}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* TWO PROMO BANNERS */}
      {/* PREMIUM PROMO BANNERS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-6 lg:grid-cols-2"
        >
          {/* ================= PC BUILD ================= */}
          <motion.article
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative isolate overflow-hidden rounded-[28px] border border-sky-400/30 bg-gradient-to-br from-sky-500 via-sky-600 to-blue-800 shadow-[0_20px_60px_-30px_rgba(2,132,199,0.65)]"
          >
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-blue-950/25 blur-3xl" />

              <div className="absolute right-[-60px] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/10" />

              <div className="absolute right-[-25px] top-1/2 h-52 w-52 -translate-y-1/2 rounded-full border border-white/10" />

              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
            </div>

            <div className="relative z-10 grid h-full grid-cols-1 sm:min-h-[340px] sm:grid-cols-[1.1fr_0.9fr]">
              {/* Text */}
              <div className="relative z-20 flex flex-col items-start px-7 pt-8 sm:py-9 sm:pl-8 sm:pr-0 xl:py-10 xl:pl-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-sky-100"
                  />
                  Custom Build
                </span>

                <h3 className="mt-6 text-[30px] font-black leading-[1.12] tracking-tight text-white sm:text-[34px] lg:text-[30px] xl:text-[38px]">
                  Better Build,
                  <br />
                  <span className="text-sky-100">
                    Better Performance
                  </span>
                </h3>

                <div className="mt-7 sm:mt-auto sm:pt-7">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-4 rounded-xl bg-white py-2 pl-5 pr-2 text-[11px] font-bold uppercase tracking-wider text-sky-800 shadow-lg shadow-blue-950/10 transition duration-300 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
                  >
                    Shop Now

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-100 text-sky-700 transition duration-300 group-hover:translate-x-0.5 group-hover:bg-sky-200">
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Image area: separate from text to avoid overlap */}
              <div className="relative flex min-h-[210px] items-end justify-center px-8 pt-4 sm:min-h-0 sm:px-3 sm:pt-8">
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full bg-blue-950/35 blur-xl"
                />

                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-200/20 blur-2xl"
                />

                <img
                  src={pcimg}
                  alt="Custom computer build"
                  loading="lazy"
                  className="relative z-10 h-[210px] w-full max-w-[260px] object-contain object-bottom drop-shadow-[0_20px_25px_rgba(0,0,0,0.25)] transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-105 motion-reduce:transform-none sm:h-[285px] sm:max-w-none xl:h-[310px]"
                />
              </div>
            </div>

            {/* Subtle bottom highlight */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
          </motion.article>

          {/* ================= CCTV SECURITY ================= */}
          <motion.article
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative isolate overflow-hidden rounded-[28px] border border-slate-700/70 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.75)]"
          >
            {/* Decorative background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />

              <div className="absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />

              <div className="absolute right-[-60px] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-cyan-300/10" />

              <div className="absolute right-[-25px] top-1/2 h-52 w-52 -translate-y-1/2 rounded-full border border-cyan-300/10" />

              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "linear-gradient(#67e8f9 1px, transparent 1px), linear-gradient(90deg, #67e8f9 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
            </div>

            <div className="relative z-10 grid h-full grid-cols-1 sm:min-h-[340px] sm:grid-cols-[1.1fr_0.9fr]">
              {/* Text */}
              <div className="relative z-20 flex flex-col items-start px-7 pt-8 sm:py-9 sm:pl-8 sm:pr-0 xl:py-10 xl:pl-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.7)]"
                  />
                  Security
                </span>

                <h3 className="mt-6 text-[30px] font-black leading-[1.12] tracking-tight text-white sm:text-[34px] lg:text-[30px] xl:text-[38px]">
                  Secure Every
                  <br />
                  <span className="text-cyan-300">
                    Corner of Space
                  </span>
                </h3>

                <div className="mt-7 sm:mt-auto sm:pt-7">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-4 rounded-xl bg-sky-500 py-2 pl-5 pr-2 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg shadow-sky-950/30 transition duration-300 hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300/40"
                  >
                    Get Quote

                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 transition duration-300 group-hover:translate-x-0.5 group-hover:bg-white/25">
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Image area */}
              <div className="relative flex min-h-[210px] items-center justify-center px-8 py-5 sm:min-h-0 sm:px-3 sm:py-8">
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-2xl"
                />

                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full bg-black/40 blur-xl"
                />

                <img
                  src={cctvimg}
                  alt="CCTV security solutions"
                  loading="lazy"
                  className="relative z-10 h-[190px] w-full max-w-[260px] object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.4)] transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-105 motion-reduce:transform-none sm:h-[250px] sm:max-w-none xl:h-[275px]"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"
            />
          </motion.article>
        </motion.div>
      </section>

      {/* DATABASE CATEGORY SHOWCASE */}
      <section className="bg-sky-50 py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Heading
            eyebrow="Browse"
            title="Shop By Category"
            sub="Main categories — click to explore full stock"
          />

          {/* Show the actual request error temporarily */}
          {productsError && (
            <div
              role="alert"
              className="mx-auto mb-8 max-w-2xl rounded-xl border border-red-200 bg-white p-5 shadow-sm"
            >
              <p className="mb-3 font-semibold text-red-700">
                Error while loading products:
              </p>

              <pre className="whitespace-pre-wrap break-words rounded-lg bg-red-50 p-4 text-sm text-red-700">
                {String(productsError)}
              </pre>

              {categoryTiles.length > 0 && (
                <p className="mt-3 text-xs text-gray-500">
                  Showing the last successfully loaded data below.
                </p>
              )}

              <button
                type="button"
                onClick={refreshProducts}
                disabled={productsLoading}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw size={15} />
                Retry
              </button>
            </div>
          )}

          {productsLoading ? (
            <p
              role="status"
              className="py-8 text-center text-gray-500"
            >
              Loading categories…
            </p>
          ) : categoryTiles.length > 0 ? (
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-3 sm:gap-5 md:gap-6 lg:grid-cols-3"
            >
              {categoryTiles.map((category) => (
                <motion.div
                  key={category.key}
                  variants={zoomIn}
                  whileHover={{ y: -8 }}
                  className="group relative h-[160px] cursor-pointer overflow-hidden rounded-2xl shadow-md sm:h-[220px] md:h-[260px]"
                >
                  <img
                    src={category.first.image}
                    alt={category.label}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="absolute inset-0 h-full w-full bg-gradient-to-br from-white to-sky-100 object-contain p-5 transition duration-700 group-hover:scale-110 sm:p-7 md:p-8"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-sky-700/85 via-sky-600/20 to-transparent" />

                  <div className="absolute left-0 top-0 bg-sky-600 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-white sm:px-3 sm:py-1.5 sm:text-[10px]">
                    {category.count} Items
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-3 sm:p-4 md:p-5">
                    <div>
                      <div className="text-[8px] font-bold uppercase tracking-widest text-white/80 sm:text-[10px]">
                        Explore
                      </div>

                      <h3 className="text-sm font-black uppercase leading-tight text-white sm:text-xl md:text-2xl">
                        {category.label}
                      </h3>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-sky-700 transition group-hover:bg-sky-700 group-hover:text-white sm:h-10 sm:w-10">
                      <ArrowRight
                        size={16}
                        className="sm:h-[18px] sm:w-[18px]"
                      />
                    </span>
                  </div>

                  <Link
                    to="/products"
                    className="absolute inset-0"
                    aria-label={`Explore ${category.label}`}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : !productsError ? (
            <p className="py-8 text-center text-gray-500">
              No in-stock products in our main categories right now.
            </p>
          ) : null}
        </div>
      </section>
      {/* DATABASE FEATURED PRODUCTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <Heading
          title="Featured Products"
          sub="Hand-picked from our main categories"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2"
        >
          {[
            { key: "all", label: "All" },
            ...CATS,
          ].map((category) => (
            <motion.button
              key={category.key}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setTab(category.key)}
              aria-pressed={tab === category.key}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition ${tab === category.key
                ? "bg-sky-600 text-white shadow-md"
                : "bg-sky-50 text-gray-600 hover:bg-sky-100"
                }`}
            >



              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {productsError && (
          <div
            role="alert"
            className="mt-8 border border-red-200 bg-red-50 p-4 text-sm text-red-700 rounded-2xl"
          >
            Could not refresh products.
            {flat.length > 0 &&
              " Showing last loaded data."}

            <button
              type="button"
              onClick={refreshProducts}
              disabled={productsLoading}
              className="ml-3 inline-flex items-center gap-1 font-semibold underline disabled:opacity-50"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        )}

        {productsLoading ? (
          <div
            role="status"
            className="mt-10 py-10 text-center text-gray-500"
          >
            Loading products…
          </div>
        ) : productsError && flat.length === 0 ? (
          <p className="mt-10 text-center text-gray-500">
            Products are temporarily unavailable.
            Please try again.
          </p>
        ) : (
          <>
            <motion.div
              layout
              className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5"
            >
              <AnimatePresence mode="popLayout">
                {shown.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{
                      opacity: 0,
                      scale: 0.95,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard
                      product={product}
                      index={index}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {shown.length === 0 && (
              <p className="mt-10 text-center text-gray-400">
                No products in this category right now.
              </p>
            )}
          </>
        )}
      </section>

      {/* LAPTOP REPAIR SERVICE */}
      <section className="relative w-full overflow-hidden bg-white py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />

          <motion.div
            animate={{
              rotate: [0, 90, 180, 270, 360],
              x: [0, 30, -30, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -top-10 left-[5%] h-64 w-64 border border-sky-200/40"
          />

          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 1.1, 1],
              x: [0, -50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -bottom-20 right-[5%] h-96 w-96 border border-blue-100/60"
          />

          <motion.div
            animate={{
              x: [-100, 100],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-1/2 h-px w-full border-t border-dashed border-sky-400/30"
          />

          <div className="absolute right-[20%] top-1/4 h-72 w-72 animate-pulse bg-sky-100/50 blur-[100px]" />

          <div className="absolute bottom-1/4 left-[20%] h-80 w-80 bg-blue-50/60 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-8">
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 lg:pr-10 lg:text-right"
            >
              <span className="inline-block bg-blue-700 px-5 py-2 text-[10px] font-black uppercase tracking-[5px] text-white shadow-xl">
                What We Do
              </span>

              <h2 className="mt-7 text-[3.5rem] font-black uppercase leading-[0.85] tracking-tighter text-blue-900 md:text-[5rem]">
                LAPTOP
                <br />
                <span
                  className="text-transparent"
                  style={{
                    WebkitTextStroke: "2px #2563eb",
                  }}
                >
                  REPAIR
                </span>
              </h2>

              <p className="mt-6 max-w-sm text-base font-medium italic leading-relaxed text-gray-600 md:text-lg lg:ml-auto">
                Motherboard chip-level repair,
                broken screen fix, keyboard replacement,
                data recovery — expert solutions.
              </p>

              <ul className="mt-10 space-y-4 lg:text-right">
                {[
                  "Motherboard Repair",
                  "Screen Replacement",
                  "Data Recovery",
                ].map((point) => (
                  <li
                    key={point}
                    className="group flex items-center gap-4 text-xs font-black uppercase tracking-[2px] text-blue-900 lg:justify-end"
                  >
                    <div className="flex h-5 w-5 items-center justify-center bg-sky-600 text-white transition-colors group-hover:bg-black">
                      <Check
                        size={12}
                        strokeWidth={4}
                      />
                    </div>

                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CENTER PHOTO */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative shrink-0"
            >
              <div className="absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 bg-sky-400/20 blur-[100px]" />

              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                <img
                  src={serviceimg}
                  alt="Laptop Repair Service"
                  loading="lazy"
                  className="relative z-10 h-[280px] w-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.15)] md:h-[320px]"
                />

                <div className="absolute -bottom-4 -right-4 z-20 border border-white/60 bg-white/60 p-6 shadow-2xl backdrop-blur-xl rounded-2xl">
                  <span className="block text-[10px] font-black uppercase tracking-[4px] text-blue-700">
                    Certified
                  </span>

                  <span className="block text-2xl font-black uppercase text-blue-900">
                    Expert
                  </span>

                  <div className="absolute right-0 top-0 h-2 w-2 bg-blue-700" />
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1 lg:pl-10"
            >
              <div className="mb-8 inline-flex gap-4 border-l-4 border-blue-700 bg-sky-50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-blue-700 text-white rounded-xl">
                  <Wrench size={22} />
                </div>

                <div>
                  <span className="block text-[10px] font-black uppercase tracking-[3px] text-blue-600">
                    Service Type
                  </span>

                  <span className="block text-lg font-black uppercase text-blue-900">
                    Hardware + Software
                  </span>
                </div>
              </div>

              <h3 className="text-[2.5rem] font-black uppercase leading-none tracking-tighter text-blue-900">
                Quick Fix.
                <br />

                <span className="text-sky-600">
                  Genuine Parts.
                </span>
              </h3>

              <div className="mt-10 grid grid-cols-2 gap-5">
                <div className="group border border-white/60 bg-white/40 p-6 shadow-sm backdrop-blur-md transition-all hover:bg-white rounded-2xl">
                  <span className="text-3xl font-black text-blue-700">
                    500+
                  </span>

                  <span className="mt-2 block text-[10px] font-black uppercase tracking-widest text-gray-500">
                    PC Repaired
                  </span>
                </div>

                <div className="group border border-white/60 bg-white/40 p-6 shadow-sm backdrop-blur-md transition-all hover:bg-white rounded-2xl">
                  <span className="text-3xl font-black text-blue-700">
                    SAME
                  </span>

                  <span className="mt-2 block text-[10px] font-black uppercase tracking-widest text-gray-500">
                    Day Fix
                  </span>
                </div>
              </div>

              <Link
                to="/contact"
                className="mt-10 inline-flex items-center gap-4 bg-blue-700 px-10 py-5 text-[11px] font-black uppercase tracking-[5px] text-white shadow-xl shadow-blue-200 transition-all hover:bg-black rounded-xl"
              >
                Get Service Now
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Heading
            eyebrow="Our Process"
            title="How It Works"
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STEPS.map((step, index) => (
              <motion.div
                key={step.t}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="relative bg-white p-8 shadow-md rounded-2xl"
              >
                <span className="absolute right-0 top-0 select-none px-3 text-5xl font-black text-sky-100">
                  {index + 1}
                </span>

                <div className="flex h-14 w-14 items-center justify-center bg-sky-600 text-white shadow-md rounded-xl">
                  <step.icon size={26} />
                </div>

                <h3 className="mt-5 text-lg font-black uppercase tracking-wide text-gray-900">
                  {step.t}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {step.d}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DATABASE TOP PICKS */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-center justify-between gap-4"
        >
          <h2 className="flex items-center gap-3 text-2xl font-black text-gray-900 md:text-3xl">
            <Zap
              className="text-sky-500"
              size={26}
            />
            Top Picks
          </h2>

          <Link
            to="/products"
            className="text-xs font-bold uppercase tracking-widest text-sky-600 hover:text-sky-700"
          >
            View All →
          </Link>
        </motion.div>

        {productsLoading ? (
          <p
            role="status"
            className="py-8 text-center text-gray-500"
          >
            Loading top picks…
          </p>
        ) : topPicks.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {topPicks.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-gray-400">
            {productsError
              ? "Top picks are temporarily unavailable."
              : "No top picks available right now."}
          </p>
        )}
      </section>

      {/* STATS */}
      <section
        ref={statsRef}
        className="relative overflow-hidden bg-gradient-to-r from-sky-500 to-blue-700 py-16 md:py-20"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-[60px]" />

          <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-blue-300/20 blur-[60px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <span className="inline-block border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[4px] text-white">
              Our Impact
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Numbers That{" "}
              <span className="text-sky-200">
                Speak
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {STATS.map((stat) => (
              <StatBox
                key={stat.label}
                {...stat}
                inView={statsInView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-blue-50/40 to-white py-28">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 h-[28rem] w-[28rem] animate-[float_20s_ease-in-out_infinite] rounded-full bg-gradient-to-br from-sky-200/40 to-blue-200/20 blur-[100px]" />

          <div className="absolute -bottom-20 -right-20 h-[32rem] w-[32rem] animate-[float_25s_ease-in-out_infinite_reverse] rounded-full bg-gradient-to-tl from-blue-200/30 to-sky-100/20 blur-[90px]" />

          <div className="absolute left-1/2 top-1/2 h-[20rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-100/30 via-sky-100/20 to-transparent blur-[80px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 text-center">
            <span className="inline-block bg-blue-700 px-4 py-1.5 text-[10px] font-black uppercase tracking-[5px] text-white shadow-lg">
              Our Promise
            </span>

            <h2 className="mt-6 text-2xl font-black leading-[0.9] tracking-tight text-blue-900 md:text-4xl">
              WHY CHOOSE
              <span className="text-blue-600">
                {" "}CORE
              </span>
            </h2>

            <p className="mt-4 text-sm text-gray-500 md:text-base">
              Quality, trust & service — all in one place
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3"
          >
            {VALUES.map((value, index) => (
              <motion.div
                key={value.t}
                variants={fadeUp}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden border border-white/60 bg-white/50 p-8 shadow-xl shadow-blue-100/20 backdrop-blur-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-200/30 rounded-2xl"
              >
                <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-blue-600 to-sky-400" />

                <div className="flex h-16 w-16 items-center justify-center bg-gradient-to-br from-blue-700 to-sky-600 text-white shadow-xl shadow-blue-600/20 rounded-xl">
                  <value.icon
                    size={28}
                    strokeWidth={2.5}
                  />
                </div>

                <h3 className="mt-6 text-xl font-black uppercase leading-tight tracking-tight text-gray-900">
                  {value.t}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {value.d}
                </p>

                <span className="pointer-events-none absolute -bottom-2 -right-2 select-none text-[8rem] font-black leading-none text-blue-50/50">
                  {pad(index + 1)}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden bg-white py-28">
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-full opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(#0ea5e9 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div className="max-w-xl">
              <span className="text-xs font-black uppercase tracking-[6px] text-sky-600">
                Testimonials
              </span>

              <h2 className="mt-4 text-2xl font-black uppercase leading-none tracking-tighter text-gray-900 md:text-4xl">
                What Our{" "}
                <span className="text-sky-600">
                  Clients
                </span>{" "}
                Say
              </h2>
            </div>

            <div className="flex items-center gap-4 border-l-4 border-sky-600 bg-sky-50 px-6 py-4">
              <div className="text-right">
                <p className="text-sm font-black uppercase leading-none text-gray-900">
                  4.9 / 5.0
                </p>

                <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  Average Customer Rating
                </p>
              </div>

              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map(
                  (_, index) => (
                    <Star
                      key={index}
                      size={14}
                      fill="currentColor"
                    />
                  )
                )}
              </div>
            </div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
          >
            {TESTIMONIALS.map((testimonial) => (
              <motion.div
                key={testimonial.n}
                variants={fadeUp}
                whileHover={{ y: -10 }}
                className="group relative flex flex-col border border-gray-100 bg-white p-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)] transition-all duration-500 rounded-2xl"
              >
                <div className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center bg-sky-50 text-sky-600 transition-all duration-500 group-hover:bg-sky-600 group-hover:text-white rounded-xl">
                  <Quote
                    size={20}
                    strokeWidth={3}
                    fill="currentColor"
                    className="opacity-20"
                  />
                </div>

                <div className="mb-8 flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map(
                    (_, index) => (
                      <Star
                        key={index}
                        size={14}
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    )
                  )}
                </div>

                <p className="relative z-10 flex-1 text-lg italic leading-relaxed text-gray-600">
                  “{testimonial.t}”
                </p>

                <div className="mt-10 flex items-center gap-4 border-t border-gray-50 pt-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-sky-600 text-lg font-black text-white shadow-lg rounded-xl">
                    {testimonial.n.charAt(0)}
                  </div>

                  <div>
                    <div className="text-sm font-black uppercase tracking-tight text-gray-900">
                      {testimonial.n}
                    </div>

                    <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-sky-600">
                      {testimonial.r}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-sky-600 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-16 flex justify-center">
            <div className="flex items-center gap-3 text-gray-400">
              <ShieldCheck
                size={18}
                className="shrink-0 text-sky-500"
              />

              <span className="text-[10px] font-black uppercase tracking-[3px]">
                Verified Google & Local Reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FREE QUOTE FORM */}
      <section className="relative overflow-hidden bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 py-20">
        <div className="absolute -left-20 -top-20 h-80 w-80 bg-white/10" />

        <div className="absolute -right-16 bottom-0 h-64 w-64 bg-white/10" />

        <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-2 lg:px-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex w-fit items-center gap-2 bg-white/15 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-white">
              <Sparkles size={14} />
              Free Quote
            </span>

            <h2 className="mt-5 text-3xl font-black leading-tight text-white md:text-4xl">
              Tell Us What You Need
            </h2>

            <p className="mt-4 text-white/80">
              Fill in the form — we'll send the best quote
              & suggestions on WhatsApp, completely free.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "No spam, no obligation",
                "Reply within minutes",
                "Expert recommendation",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-white"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-white text-sky-600">
                    <Check size={14} />
                  </span>

                  {point}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={submitQuote}
            className="space-y-4 bg-white p-7 shadow-2xl md:p-8"
          >
            <div>
              <label
                htmlFor="home-quote-name"
                className="text-[11px] font-bold uppercase tracking-widest text-gray-500"
              >
                Your Name
              </label>

              <input
                id="home-quote-name"
                required
                autoComplete="name"
                value={form.name}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    name: event.target.value,
                  }))
                }
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:bg-white focus:shadow-md"
                placeholder="e.g. Rahul"
              />
            </div>

            <div>
              <label
                htmlFor="home-quote-phone"
                className="text-[11px] font-bold uppercase tracking-widest text-gray-500"
              >
                Phone / WhatsApp
              </label>

              <input
                id="home-quote-phone"
                type="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    phone: event.target.value,
                  }))
                }
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:bg-white focus:shadow-md"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label
                htmlFor="home-quote-need"
                className="text-[11px] font-bold uppercase tracking-widest text-gray-500"
              >
                Requirement
              </label>

              <select
                id="home-quote-need"
                value={form.need}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    need: event.target.value,
                  }))
                }
                className="mt-1.5 w-full bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:bg-white focus:shadow-md"
              >
                {[
                  "Custom PC",
                  "CCTV Installation",
                  "Repair / Service",
                  "Accessories",
                  "AMC Plan",
                  "Other",
                ].map((option) => (
                  <option
                    key={option}
                    value={option}
                  >
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="home-quote-message"
                className="text-[11px] font-bold uppercase tracking-widest text-gray-500"
              >
                Message (optional)
              </label>

              <textarea
                id="home-quote-message"
                rows={3}
                value={form.msg}
                onChange={(event) =>
                  setForm((previous) => ({
                    ...previous,
                    msg: event.target.value,
                  }))
                }
                className="mt-1.5 w-full resize-none bg-sky-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:bg-white focus:shadow-md"
                placeholder="Budget, use-case, etc."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="flex w-full items-center justify-center gap-2 bg-sky-600 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md transition hover:bg-sky-700"
            >
              <Send size={15} />
              Get Free Quote
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Heading title="Frequently Asked" />

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const open = openFaq === index;

              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.05,
                  }}
                  className={`shadow-sm transition-colors ${open
                    ? "bg-white"
                    : "bg-white/70 hover:bg-white"
                    }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(open ? -1 : index)
                    }
                    aria-expanded={open}
                    aria-controls={`home-faq-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-bold text-gray-900 md:text-base">
                      {faq.q}
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-sky-600 text-white">
                      {open ? (
                        <Minus size={16} />
                      ) : (
                        <Plus size={16} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`home-faq-${index}`}
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.3,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-gray-600">
                          {faq.a}
                        </p>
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
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 bg-sky-50 p-10 shadow-md md:flex-row md:p-14"
        >
          <div>
            <h3 className="text-3xl font-black text-gray-900 md:text-4xl">
              Build Your Dream PC
            </h3>

            <p className="mt-3 max-w-md text-gray-500">
              Gaming, editing, trading or office —
              we'll build it to fit your budget and
              needs.
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="https://wa.me/918905120550"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 whitespace-nowrap bg-sky-600 px-8 py-4 font-bold uppercase tracking-widest text-white shadow-md transition hover:bg-sky-700 rounded-xl"
          >
            Start Building
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </section>
    </div>
  );
}