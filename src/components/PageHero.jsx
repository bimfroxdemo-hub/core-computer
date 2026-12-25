// Shared premium page header used by every inner page.

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  crumb,
  image,
  compact = false,
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-[#030b1f] pt-[78px] text-white">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.3),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030b1f] to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`relative mx-auto max-w-5xl px-6 text-center ${
          compact ? "py-12 md:py-16" : "py-16 md:py-24"
        }`}
      >
        {crumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300 backdrop-blur"
          >
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight size={12} className="opacity-60" />
            <span className="text-sky-300">{crumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-sky-300">
            {eyebrow}
          </p>
        )}

        <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
          {title}
          {highlight && (
            <>
              {" "}
              <span className="bg-gradient-to-r from-sky-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                {highlight}
              </span>
            </>
          )}
        </h1>

        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            {subtitle}
          </p>
        )}

        {children && (
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {children}
          </div>
        )}
      </motion.div>
    </section>
  );
}

// Reusable button styles for hero / CTA areas
export const heroBtnPrimary =
  "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/40";

export const heroBtnGhost =
  "inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10";
