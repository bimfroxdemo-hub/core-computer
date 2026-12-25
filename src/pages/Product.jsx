import { useState, useMemo, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import useProducts from "../hooks/useProducts.js";
import {
  Search,
  X,
  Heart,
  ChevronDown,
  Grid3X3,
  List,
  RefreshCw,
  Info,
  XCircle,
} from "lucide-react";


const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' fill='%23f3f4f6'%3E%3Crect width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%239ca3af'%3ENo Image%3C/text%3E%3C/svg%3E";

export default function Product() {
  const { products: rawProducts, loading, error } = useProducts();
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");

  const categories = useMemo(
    () => ["All", ...new Set(rawProducts.map((p) => p.category))],
    [rawProducts]
  );

  const filtered = useMemo(() => {
    let result = rawProducts.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const searchMatch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toString().includes(searchTerm);
      return catMatch && searchMatch;
    });

    if (sortBy === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === "stock-high") result.sort((a, b) => b.quantity - a.quantity);
    if (sortBy === "stock-low") result.sort((a, b) => a.quantity - b.quantity);

    return result;
  }, [rawProducts, category, searchTerm, sortBy]);

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const p of rawProducts) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [rawProducts]);

  // Close the details popup with Esc and stop the page behind it scrolling.
  useEffect(() => {
    if (!selectedProduct) return;

    const onKey = (e) => e.key === "Escape" && setSelectedProduct(null);
    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProduct]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setCategory("All");
    setSearchTerm("");
    setSortBy("name");
  };

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = PLACEHOLDER_IMAGE;
  };

  const inStockCount = filtered.filter((p) => p.quantity > 0).length;
  const outOfStockCount = filtered.filter((p) => p.quantity === 0).length;

  return (
    <>
     <Helmet>
  <title>Products | Core Computer & CCTV - Computer Parts, CCTV & IT Accessories</title>

  <meta
    name="description"
    content={`Browse ${rawProducts.length}+ computer parts, CCTV products, networking devices, printers, monitors, accessories and IT solutions from Core Computer & CCTV Surat.`}
  />

  <meta
    name="keywords"
    content="Core Computer Surat, CCTV Camera, Computer Parts, Mouse, Keyboard, Monitor, Motherboard, Processor, Networking, Printer, IT Accessories, Computer Shop Surat"
  />

  <meta name="author" content="Core Computer & CCTV" />
  <meta name="robots" content="index, follow" />

  <link rel="canonical" href="https://www.corecomputercctv.in/products" />

  {/* Open Graph */}
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Products | Core Computer & CCTV" />
  <meta
    property="og:description"
    content="Explore computer parts, CCTV products and IT accessories."
  />
  <meta property="og:url" content="https://www.corecomputercctv.in/products" />
  <meta property="og:image" content="https://www.corecomputercctv.in/og-image.jpg" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="Products | Core Computer & CCTV"
  />
  <meta
    name="twitter:description"
    content="Browse all IT products and CCTV solutions."
  />
  <meta
    name="twitter:image"
    content="https://www.corecomputercctv.in/og-image.jpg"
  />
</Helmet>

      <div className="pt-[78px] bg-slate-50 min-h-screen">
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[#030b1f] text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(37,99,235,0.3),transparent_50%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="text-center md:text-left">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-sky-200 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                  Live stock catalog
                </span>

                <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
                  Our{" "}
                  <span className="bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">
                    Products
                  </span>
                </h1>

                <p className="mt-3 text-slate-300 text-sm sm:text-base">
                  {rawProducts.length}+ products across{" "}
                  {Math.max(categories.length - 1, 0)} categories
                </p>
              </div>

              <div className="flex justify-center gap-3">
                <div className="min-w-[110px] rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 text-center backdrop-blur">
                  <div className="text-2xl font-bold text-emerald-300">
                    {inStockCount}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-300">
                    In Stock
                  </div>
                </div>
                <div className="min-w-[110px] rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 text-center backdrop-blur">
                  <div className="text-2xl font-bold text-rose-300">
                    {outOfStockCount}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-300">
                    Out of Stock
                  </div>
                </div>
              </div>
            </div>

            {/* Search */}
            <div className="relative mt-8 max-w-2xl mx-auto md:mx-0">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, brand or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl bg-white pl-14 pr-12 py-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-2xl shadow-sky-950/40 outline-none ring-4 ring-transparent focus:ring-sky-400/40 transition"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ================= STICKY TOOLBAR ================= */}
        <div className="sticky top-[78px] z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-3 sm:px-6">
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2 py-3">
              {/* Category chips */}
              <div className="w-full sm:w-auto sm:flex-1 min-w-0 flex gap-2 overflow-x-auto pb-1 -mb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_calc(100%-32px),transparent)] pr-8">
                {categories.map((cat) => {
                  const active = category === cat;
                  const count =
                    cat === "All"
                      ? rawProducts.length
                      : categoryCounts[cat] || 0;

                  return (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                        active
                          ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-blue-600/30"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                      }`}
                    >
                      {cat === "All" ? "All" : cat}
                      <span
                        className={`rounded-full px-1.5 text-[10px] ${
                          active
                            ? "bg-white/25 text-white"
                            : "bg-white text-slate-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right controls */}
              <div className="flex items-center gap-2 shrink-0 ml-auto">
                <div className="hidden sm:flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    aria-label="Grid view"
                    className={`rounded-lg p-2 transition ${
                      viewMode === "grid"
                        ? "bg-white shadow text-sky-600"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    aria-label="List view"
                    className={`rounded-lg p-2 transition ${
                      viewMode === "list"
                        ? "bg-white shadow text-sky-600"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="appearance-none rounded-xl bg-slate-100 border-0 text-slate-700 text-xs sm:text-sm font-medium pl-3 pr-8 py-2.5 focus:ring-2 focus:ring-sky-500 cursor-pointer"
                  >
                    <option value="name">Name A-Z</option>
                    <option value="stock-high">Stock High</option>
                    <option value="stock-low">Stock Low</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= PRODUCTS ================= */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
          {!loading && !error && (
            <p className="mb-5 text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filtered.length}
              </span>{" "}
              {filtered.length === 1 ? "product" : "products"}
              {category !== "All" && (
                <>
                  {" "}
                  in <span className="font-semibold text-slate-900">{category}</span>
                </>
              )}
            </p>
          )}

          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-slate-200/70 p-4 animate-pulse"
                >
                  <div className="h-40 rounded-xl bg-slate-100" />
                  <div className="mt-4 h-3 w-1/3 rounded bg-slate-100" />
                  <div className="mt-2 h-4 w-4/5 rounded bg-slate-100" />
                  <div className="mt-5 h-9 rounded-xl bg-slate-100" />
                </div>
              ))}
            </div>
          ) : error && rawProducts.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center text-rose-700">
              <XCircle className="mx-auto mb-3 w-8 h-8" />
              {error}
            </div>
          ) : filtered.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6"
                  : "flex flex-col gap-3 sm:gap-4"
              }
            >
              {filtered.map((item) => {
                const inStock = item.quantity > 0;
                const low = inStock && item.quantity <= 3;

                return (
                  <article
                    key={item.id}
                    className={`group relative rounded-2xl bg-white border border-slate-200/70 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_20px_40px_-15px_rgba(14,116,144,0.35)] ${
                      viewMode === "list" ? "flex items-center p-3 sm:p-4 gap-4" : "flex flex-col"
                    }`}
                  >
                    {/* Image */}
                    <div
                      className={`relative bg-gradient-to-b from-slate-50 to-slate-100/70 ${
                        viewMode === "list"
                          ? "w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-xl"
                          : "h-40 sm:h-52"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={handleImageError}
                        className={`w-full h-full object-contain p-3 sm:p-5 mix-blend-multiply transition-transform duration-500 group-hover:scale-105 ${
                          inStock ? "" : "opacity-60 grayscale"
                        }`}
                      />

                      <span className="absolute top-2 left-2 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[9px] sm:text-[11px] font-semibold text-sky-700 shadow-sm ring-1 ring-slate-200/70">
                        {item.category}
                      </span>

                      <span
                        className={`absolute top-2 right-2 rounded-full px-2.5 py-1 text-[9px] sm:text-[11px] font-semibold ring-1 ${
                          !inStock
                            ? "bg-rose-50 text-rose-700 ring-rose-200"
                            : low
                            ? "bg-amber-50 text-amber-700 ring-amber-200"
                            : "bg-emerald-50 text-emerald-700 ring-emerald-200"
                        }`}
                      >
                        {!inStock ? "Out" : low ? `Only ${item.quantity}` : item.quantity}
                      </span>

                      <button
                        onClick={() => toggleWishlist(item.id)}
                        aria-label="Save product"
                        className={`absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition ${
                          wishlist.includes(item.id)
                            ? "bg-rose-500 text-white"
                            : "bg-white/90 text-slate-500 ring-1 ring-slate-200 hover:text-rose-500"
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={wishlist.includes(item.id) ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    {/* Content */}
                    <div
                      className={`p-3 sm:p-4 ${
                        viewMode === "list" ? "flex-1 min-w-0" : "flex flex-1 flex-col"
                      }`}
                    >
                      <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-sky-600">
                        {item.brand}
                      </p>
                      <h3
                        className={`mt-1 font-semibold leading-snug text-slate-900 line-clamp-2 ${
                          viewMode === "list" ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                        }`}
                      >
                        {item.name}
                      </h3>

                      <div className="mt-auto pt-3 sm:pt-4 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-medium ${
                            inStock ? "text-emerald-600" : "text-rose-600"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              inStock ? "bg-emerald-500" : "bg-rose-500"
                            }`}
                          />
                          {inStock ? "In Stock" : "Out of stock"}
                        </span>

                        <button
                          onClick={() => setSelectedProduct(item)}
                          className="rounded-xl bg-slate-900 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-gradient-to-r hover:from-sky-500 hover:to-blue-600"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-3xl bg-sky-100 flex items-center justify-center mx-auto mb-6">
                <Search className="w-9 h-9 text-sky-600" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                No products found
              </h2>
              <p className="text-slate-500 mb-8">
                Try a different search or category
              </p>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5"
              >
                <RefreshCw className="w-4 h-4" />
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* ================= DETAILS MODAL ================= */}
        {selectedProduct && (
          <div
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
            className="fixed inset-0 z-[60] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto flex flex-col md:flex-row"
            >
              {/* Image */}
              <div className="md:w-1/2 bg-gradient-to-br from-slate-50 to-sky-50 p-6 sm:p-10 flex items-center justify-center">
                <div className="relative w-full max-w-sm">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    onError={handleImageError}
                    className="w-full max-h-[240px] sm:max-h-[360px] object-contain mix-blend-multiply"
                  />
                  <span
                    className={`absolute top-0 right-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                      selectedProduct.quantity > 0
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                        : "bg-rose-50 text-rose-700 ring-rose-200"
                    }`}
                  >
                    {selectedProduct.quantity > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="md:w-1/2 p-6 sm:p-8">
                <div className="flex justify-between items-start gap-3 mb-5">
                  <div>
                    <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                      {selectedProduct.category}
                    </span>
                    <h2 className="mt-3 text-xl sm:text-2xl font-bold leading-snug text-slate-900">
                      {selectedProduct.name}
                    </h2>
                    <p className="mt-1 text-base font-medium text-slate-500">
                      {selectedProduct.brand}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close"
                    className="shrink-0 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="text-xs text-slate-500 mb-1">Product ID</div>
                      <div className="text-lg font-bold text-slate-900">
                        #{selectedProduct.id}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <div className="text-xs text-slate-500 mb-1">Unit</div>
                      <div className="text-lg font-bold text-slate-900">
                        {selectedProduct.unit}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-600">
                        Availability
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          selectedProduct.quantity > 0
                            ? "text-emerald-600"
                            : "text-rose-600"
                        }`}
                      >
                        {selectedProduct.quantity > 0 ? "Available" : "Out of Stock"}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <div className="text-3xl font-extrabold text-slate-900">
                        {selectedProduct.quantity}
                      </div>
                      <div className="text-slate-500 text-sm">units available</div>
                    </div>
                  </div>

                  {selectedProduct.description && (
                    <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-line">
                      {selectedProduct.description}
                    </p>
                  )}

                  <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4">
                    <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2 text-sm">
                      <Info className="w-4 h-4 text-sky-600" />
                      Product Information
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-700">
                      <li><span className="font-medium">Category:</span> {selectedProduct.category}</li>
                      <li><span className="font-medium">Brand:</span> {selectedProduct.brand}</li>
                      <li>
                        <span className="font-medium">Quantity:</span>{" "}
                        {selectedProduct.quantity} {selectedProduct.unit}
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-3 pt-1">
                    <a
                      href={`https://wa.me/918905120550?text=${encodeURIComponent(
                        `Hello! I'm interested in: ${selectedProduct.name} (ID: #${selectedProduct.id}) - Quantity: ${selectedProduct.quantity} ${selectedProduct.unit}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 px-4 font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:bg-emerald-600"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      WhatsApp
                    </a>

                    <button
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      className={`flex-1 rounded-xl py-3 px-4 font-semibold transition ${
                        wishlist.includes(selectedProduct.id)
                          ? "bg-rose-50 text-rose-600 border border-rose-200"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      <Heart
                        className="w-5 h-5 inline mr-2"
                        fill={wishlist.includes(selectedProduct.id) ? "currentColor" : "none"}
                      />
                      {wishlist.includes(selectedProduct.id) ? "Saved" : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
