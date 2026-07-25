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
      className="group relative bg-white shadow-sm hover:shadow-2xl transition-shadow duration-300 flex flex-col"
    >
      {/* IMAGE */}
      <div className="relative h-[200px] bg-gradient-to-br from-sky-50 to-blue-50 flex items-center justify-center overflow-hidden">
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-full object-contain p-5"
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.5 }}
        />
        <span
          className={`absolute top-0 left-0 text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 text-white ${
            low ? "bg-amber-500" : "bg-sky-500"
          }`}
        >
          {low ? "Low Stock" : "In Stock"}
        </span>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 right-3 w-8 h-8 bg-white text-sky-600 flex items-center justify-center shadow-md hover:bg-sky-600 hover:text-white transition"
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
            className="w-8 h-8 bg-sky-600 text-white flex items-center justify-center hover:bg-sky-700 transition"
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