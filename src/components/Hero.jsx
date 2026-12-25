import { motion, useReducedMotion } from "framer-motion";
import heroimg1 from "../assets/CC/heroimgbg.png";

/* ---------------------------------- data ---------------------------------- */
const PHONE = "+918320534740";

const services = ["Computer Repair", "PC Build", "Gaming Setup", "CCTV Installation"];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "5,000+", label: "Devices Serviced" },
  { value: "24/7", label: "Support" },
];

const highlights = [
  { icon: "bolt", title: "Same-Day Repair", sub: "Most issues fixed within 24h" },
  { icon: "shield", title: "CCTV Installed", sub: "HD setup + mobile access" },
];

/* ------------------------------- animation -------------------------------- */
const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/* -------------------------------- helpers --------------------------------- */
function Icon({ name, className = "h-4 w-4" }) {
  const paths = {
    bolt: <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l1-8Z" />,
    shield: (
      <path d="M12 3l7 3v6c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3Z" />
    ),
    check: <path d="M4.5 12.5l5 5 10-11" />,
    phone: (
      <path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 15v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z" />
    ),
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

function Stars({ className = "h-3.5 w-3.5" }) {
  return (
    <span className="flex gap-0.5 text-amber-300">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

/* --------------------------------- Hero ----------------------------------- */
export default function Hero() {
  const reduce = useReducedMotion();
  const float = (delay = 0, distance = 12, duration = 6) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration, delay, repeat: Infinity, ease: "easeInOut" },
        };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#030b1a] pt-28 pb-16 sm:pt-24 lg:flex lg:min-h-screen lg:items-center lg:pb-0"
    >
      {/* ----------------------------- background ----------------------------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_12%_0%,#0c2f66_0%,#071733_42%,#030b1a_100%)]" />
        <div className="absolute -left-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-cyan-500/25 blur-[120px]" />
        <div className="absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-600/25 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-400/10 blur-[110px]" />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
        {/* bottom fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#030b1a]" />
      </div>

      {/* ------------------------------ content ------------------------------- */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* ============================ LEFT ============================ */}
          <motion.div variants={container} initial="hidden" animate="show">
            {/* badge */}
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pl-2 pr-4 text-[11px] font-medium tracking-wide text-white/85 backdrop-blur-xl sm:text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                Premium Computer Repair &amp; CCTV Solutions
              </div>
            </motion.div>

            {/* heading */}
            <motion.h1
              variants={fadeUp}
              className="mt-6 text-[2.6rem] font-black leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            >
              Core Computer
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                &amp; CCTV Solutions
              </span>
            </motion.h1>

            {/* subline */}
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            >
              Expert repairs, custom PC builds, gaming rigs and HD CCTV installation —
              done right the first time, by people who actually care about your setup.
            </motion.p>

            {/* service chips */}
            <motion.ul
              variants={fadeUp}
              className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-white/60 sm:text-sm"
            >
              {services.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-cyan-400/15 text-cyan-300">
                    <Icon name="check" className="h-2.5 w-2.5" />
                  </span>
                  {s}
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`tel:${PHONE}`}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(34,211,238,0.65)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:text-base"
              >
                <Icon name="phone" className="h-4 w-4" />
                Call Now
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>

              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.12] sm:text-base"
              >
                Get a Free Quote
                <Icon
                  name="arrow"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>

            {/* trust row */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/60"
            >
              <span className="flex items-center gap-2">
                <Stars />
                <span className="font-semibold text-white/85">4.9/5</span>
                <span className="hidden sm:inline">customer rating</span>
              </span>
              <span className="h-4 w-px bg-white/15" />
              <span className="flex items-center gap-1.5">
                <Icon name="check" className="h-3.5 w-3.5 text-cyan-300" />
                Doorstep service in Surat
              </span>
            </motion.div>

            {/* stats */}
            <motion.div
              variants={fadeUp}
              className="mt-8 grid max-w-md grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] py-4 backdrop-blur-xl"
            >
              {stats.map((s) => (
                <div key={s.label} className="px-3 text-center sm:px-4">
                  <p className="text-lg font-bold text-white sm:text-xl">{s.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/45 sm:text-[11px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ============================ RIGHT =========================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative aspect-square w-full max-w-[420px] sm:max-w-[520px] lg:max-w-[580px]">
              {/* soft halo */}
              <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,rgba(37,99,235,0.18)_45%,transparent_70%)] blur-2xl" />

              {/* rotating conic ring */}
              <div
                aria-hidden="true"
                className={`absolute inset-[4%] rounded-full bg-[conic-gradient(from_0deg,rgba(34,211,238,0)_0deg,rgba(34,211,238,0.75)_70deg,rgba(59,130,246,0)_160deg,rgba(59,130,246,0.6)_260deg,rgba(34,211,238,0)_360deg)] opacity-70 blur-[1px] ${
                  reduce ? "" : "animate-[spin_16s_linear_infinite]"
                }`}
                style={{ maskImage: "radial-gradient(circle, transparent 68%, #000 70%)" }}
              />

              {/* dark glass disc */}
              <div className="absolute inset-[10%] rounded-full border border-white/10 bg-gradient-to-br from-[#0a1c3d]/90 via-[#061229]/90 to-[#030b1a]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl" />

              {/* subtle inner rings */}
              <div className="absolute inset-[19%] rounded-full border border-white/[0.06]" />
              <div className="absolute inset-[29%] rounded-full border border-white/[0.04]" />

              {/* product image */}
              <motion.img
                {...float(0, 10, 7)}
                src={heroimg1}
                alt="Core Computer — repair, custom PC builds and CCTV installation"
                loading="eager"
                className="relative z-10 h-full w-full object-contain p-4 drop-shadow-[0_28px_50px_rgba(2,10,26,0.75)]"
              />

              {/* floating card 1 */}
              <motion.div
                {...float(0.4, 14, 6.5)}
                className="absolute -left-1 top-[12%] z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:-left-6 sm:px-4 sm:py-3"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan-400/20 text-cyan-300">
                  <Icon name="bolt" className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="text-[11px] font-semibold leading-tight text-white sm:text-xs">
                    {highlights[0].title}
                  </p>
                  <p className="text-[9px] leading-tight text-white/55 sm:text-[10px]">
                    {highlights[0].sub}
                  </p>
                </div>
              </motion.div>

              {/* floating card 2 */}
              <motion.div
                {...float(1.2, 12, 7.5)}
                className="absolute -right-1 bottom-[14%] z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:-right-5 sm:px-4 sm:py-3"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-500/20 text-blue-300">
                  <Icon name="shield" className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="text-[11px] font-semibold leading-tight text-white sm:text-xs">
                    {highlights[1].title}
                  </p>
                  <p className="text-[9px] leading-tight text-white/55 sm:text-[10px]">
                    {highlights[1].sub}
                  </p>
                </div>
              </motion.div>

              {/* rating pill */}
              <motion.div
                {...float(0.8, 10, 8)}
                className="absolute bottom-[2%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              >
                <Stars className="h-3 w-3" />
                <span className="text-[11px] font-semibold text-white">Trusted by 5,000+</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
