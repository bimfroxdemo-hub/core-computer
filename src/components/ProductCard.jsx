import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const ProductCard = ({ product, index = 0 }) => {
  if (!product || product.quantity === 0) return null;
  const low = product.quantity <= 3;

  const wa = `https://wa.me/918905120550?text=${encodeURIComponent(
    "Hi, I need price for " + product.name
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: (index % 5) * 0.06 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:border-sky-200 hover:shadow-[0_24px_48px_-16px_rgba(14,116,144,0.35)]"
    >
      {/* IMAGE */}
      <div className="relative h-[200px] bg-gradient-to-b from-slate-50 to-sky-50/70 flex items-center justify-center overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full object-contain p-5 mix-blend-multiply"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.5 }}
        />
        <span
          className={`absolute top-3 left-3 rounded-full text-[10px] uppercase tracking-wider font-bold px-3 py-1 shadow-sm ring-1 ${
            low
              ? "bg-amber-50 text-amber-700 ring-amber-200"
              : "bg-emerald-50 text-emerald-700 ring-emerald-200"
          }`}
        >
          {low ? "Low Stock" : "In Stock"}
        </span>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-sky-600 flex items-center justify-center shadow-md ring-1 ring-slate-200 hover:bg-sky-600 hover:text-white transition"
          aria-label="Enquire on WhatsApp"
        >
          <MessageCircle size={15} />
        </a>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-[13px] font-bold text-gray-900 line-clamp-2 min-h-[40px] leading-snug">
          {product.name}
        </h3>
        <p className="text-[10px] text-gray-400 mt-1.5 uppercase tracking-widest">
          {product.brand}
        </p>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-600">
            {product.category}
          </span>
          <Link
            to="/contact"
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md shadow-sky-500/30 hover:-translate-y-0.5 transition"
            aria-label="View details"
          >
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;