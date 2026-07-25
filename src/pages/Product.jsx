import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { products } from "../data/products";
import {
  Search,
  X,
  Heart,
  ChevronDown,
  Grid3X3,
  List,
  Filter,
  RefreshCw,
  Info,
  CheckCircle,
  XCircle,
} from "lucide-react";

const rawProducts = Object.values(products).flat();

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' fill='%23f3f4f6'%3E%3Crect width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%239ca3af'%3ENo Image%3C/text%3E%3C/svg%3E";

export default function Product() {
  const [category, setCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  const categories = useMemo(
    () => ["All", ...new Set(rawProducts.map((p) => p.category))],
    []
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
  }, [category, searchTerm, sortBy]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setCategory("All");
    setSearchTerm("");
    setSortBy("name");
    setShowFilters(false);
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

  <link rel="canonical" href="https://yourdomain.com/products" />

  {/* Open Graph */}
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Products | Core Computer & CCTV" />
  <meta
    property="og:description"
    content="Explore computer parts, CCTV products and IT accessories."
  />
  <meta property="og:url" content="https://yourdomain.com/products" />
  <meta property="og:image" content="https://yourdomain.com/og-image.jpg" />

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
    content="https://yourdomain.com/og-image.jpg"
  />
</Helmet>

      <div className="pt-10 sm:pt-10 bg-white">
        {/* HERO SECTION */}
        <div className="bg-gradient-to-r from-sky-500 to-sky-600 text-white py-10 sm:py-16 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 sm:mb-8 gap-5 sm:gap-6">
              <div className="text-center md:text-left">
                <h1 className="text-2xl sm:text-4xl font-bold mb-2">
                  Our Products
                </h1>
                <p className="text-sky-100 text-sm sm:text-base">
                  {rawProducts.length}+ products across {categories.length - 1}{" "}
                  categories
                </p>
              </div>
              <div className="flex gap-3 sm:gap-4">
                <div className="bg-white/20 backdrop-blur-sm px-4 sm:px-6 py-2.5 sm:py-3 text-center min-w-[80px] sm:min-w-[100px]">
                  <div className="text-xl sm:text-2xl font-bold">
                    {inStockCount}
                  </div>
                  <div className="text-[10px] sm:text-xs text-sky-100">
                    In Stock
                  </div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 sm:px-6 py-2.5 sm:py-3 text-center min-w-[80px] sm:min-w-[100px]">
                  <div className="text-xl sm:text-2xl font-bold">
                    {outOfStockCount}
                  </div>
                  <div className="text-[10px] sm:text-xs text-sky-100">
                    Out of Stock
                  </div>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-3.5 sm:top-4 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 sm:py-4 text-sm sm:text-base text-gray-900 focus:outline-none focus:ring-4 focus:ring-sky-300 shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* STICKY FILTER BAR */}
        <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6">
            <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
              {/* Left */}
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 text-sm font-medium transition shrink-0 ${
                    showFilters
                      ? "bg-sky-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  <span className="hidden xs:inline">Filters</span>
                </button>

                {category !== "All" && (
                  <span className="inline-flex items-center gap-1 bg-sky-100 text-sky-700 px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm truncate">
                    <span className="truncate max-w-[80px] sm:max-w-none">
                      {category}
                    </span>
                    <button
                      onClick={() => setCategory("All")}
                      className="hover:text-sky-900 shrink-0"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

              {/* Right */}
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                <div className="hidden sm:flex items-center gap-2 bg-gray-100 p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition ${
                      viewMode === "grid"
                        ? "bg-white shadow text-sky-600"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 transition ${
                      viewMode === "list"
                        ? "bg-white shadow text-sky-600"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-gray-100 border-none text-gray-700 text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 pr-8 sm:pr-10 focus:ring-2 focus:ring-sky-500 cursor-pointer"
                  >
                    <option value="name">Name A-Z</option>
                    <option value="stock-high">Stock High</option>
                    <option value="stock-low">Stock Low</option>
                  </select>
                  <ChevronDown className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                <div className="text-right min-w-[45px] sm:min-w-[80px]">
                  <div className="text-lg sm:text-2xl font-bold text-gray-900 leading-none">
                    {filtered.length}
                  </div>
                  <div className="text-[9px] sm:text-xs text-gray-500 font-medium">
                    Products
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FILTER PANEL */}
        {showFilters && (
          <div className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <div className="relative">
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setShowFilters(false);
                      }}
                      className="w-full appearance-none bg-white border border-gray-300 px-4 py-3 pr-10 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat === "All" ? "All Categories" : cat}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full appearance-none bg-white border border-gray-300 px-4 py-3 pr-10 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    >
                      <option value="name">Name (A-Z)</option>
                      <option value="stock-high">Stock (High to Low)</option>
                      <option value="stock-low">Stock (Low to High)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                <div className="flex items-end gap-3">
                  <button
                    onClick={resetFilters}
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 font-medium transition"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reset
                  </button>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="flex-1 bg-sky-500 hover:bg-sky-600 text-white px-4 py-3 font-medium transition"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS GRID */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
          {filtered.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6"
                  : "flex flex-col gap-3 sm:gap-4"
              }
            >
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${
                    viewMode === "list" ? "flex items-center p-3 sm:p-4" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative ${
                      viewMode === "list"
                        ? "w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0"
                        : "h-36 sm:h-48"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={handleImageError}
                      className="w-full h-full object-contain p-3 sm:p-4"
                    />

                    <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2 bg-sky-500 text-white text-[9px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5 sm:py-1">
                      {item.category}
                    </div>

                    <div
                      className={`absolute top-1.5 sm:top-2 right-1.5 sm:right-2 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[9px] sm:text-xs font-medium ${
                        item.quantity > 0
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.quantity > 0 ? `${item.quantity}` : "Out"}
                    </div>

                    <button
                      onClick={() => toggleWishlist(item.id)}
                      className={`absolute bottom-1.5 sm:bottom-2 right-1.5 sm:right-2 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center transition ${
                        wishlist.includes(item.id)
                          ? "bg-red-500 text-white"
                          : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Heart
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                        fill={wishlist.includes(item.id) ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className={`p-3 sm:p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <p className="text-[10px] sm:text-xs text-sky-600 font-medium uppercase tracking-wide mb-0.5 sm:mb-1">
                      {item.brand}
                    </p>
                    <h3
                      className={`font-semibold text-gray-900 line-clamp-2 ${
                        viewMode === "list" ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                      }`}
                    >
                      {item.name}
                    </h3>

                    <div className="flex items-center justify-between mt-2 sm:mt-3">
                      {item.quantity > 0 ? (
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-green-600">
                          <CheckCircle className="w-3 h-3" /> In Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-red-600">
                          <XCircle className="w-3 h-3" /> Out
                        </span>
                      )}

                      <button
                        onClick={() => setSelectedProduct(item)}
                        disabled={item.quantity === 0}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition ${
                          item.quantity > 0
                            ? "bg-sky-500 text-white hover:bg-sky-600"
                            : "bg-gray-100 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-sky-600" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                No Products Found
              </h2>
              <p className="text-gray-600 mb-8">
                Try adjusting your search or filters
              </p>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 font-medium transition"
              >
                <RefreshCw className="w-4 h-4" />
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* DETAILED MODAL */}
        {selectedProduct && (
          <div
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto flex flex-col md:flex-row"
            >
              {/* Image Section */}
              <div className="md:w-1/2 bg-gray-50 p-6 sm:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-200">
                <div className="relative w-full max-w-sm">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    onError={handleImageError}
                    className="w-full max-h-[220px] sm:max-h-none object-contain"
                  />
                  <div className="absolute top-2 left-2 bg-sky-500 text-white text-xs sm:text-sm font-medium px-3 py-1">
                    {selectedProduct.category}
                  </div>
                  <div
                    className={`absolute top-2 right-2 px-3 py-1 text-xs sm:text-sm font-medium ${
                      selectedProduct.quantity > 0
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {selectedProduct.quantity > 0 ? "In Stock" : "Out of Stock"}
                  </div>
                </div>
              </div>

              {/* Details Section */}
              <div className="md:w-1/2 p-6 sm:p-8">
                <div className="flex justify-between items-start mb-5 sm:mb-6">
                  <div>
                    <span className="text-sky-600 font-medium uppercase tracking-wide text-xs sm:text-sm">
                      {selectedProduct.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 mb-1 sm:mb-2">
                      {selectedProduct.name}
                    </h2>
                    <p className="text-base sm:text-lg font-semibold text-gray-700">
                      {selectedProduct.brand}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-400 hover:text-gray-600 shrink-0"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-gray-50 p-3 sm:p-4">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">
                        Product ID
                      </div>
                      <div className="text-base sm:text-lg font-bold text-gray-900">
                        #{selectedProduct.id}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 sm:p-4">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">
                        Unit
                      </div>
                      <div className="text-base sm:text-lg font-bold text-gray-900">
                        {selectedProduct.unit}
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-200 p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <span className="text-sm font-medium text-gray-700">
                        Availability
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          selectedProduct.quantity > 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {selectedProduct.quantity > 0
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="text-2xl sm:text-3xl font-bold text-gray-900">
                        {selectedProduct.quantity}
                      </div>
                      <div className="text-gray-600 text-sm sm:text-base">
                        units available
                      </div>
                    </div>
                  </div>

                  <div className="bg-sky-50 border border-sky-100 p-3 sm:p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                      <Info className="w-4 h-4 text-sky-600" />
                      Product Information
                    </h3>
                    <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                      <li>
                        <span className="font-medium">Category:</span>{" "}
                        {selectedProduct.category}
                      </li>
                      <li>
                        <span className="font-medium">Brand:</span>{" "}
                        {selectedProduct.brand}
                      </li>
                      <li>
                        <span className="font-medium">Quantity:</span>{" "}
                        {selectedProduct.quantity} {selectedProduct.unit}
                      </li>
                      <li>
                        <span className="font-medium">Status:</span>{" "}
                        {selectedProduct.quantity > 0
                          ? "Available"
                          : "Out of Stock"}
                      </li>
                    </ul>
                  </div>

                  <div className="flex gap-3 pt-2 sm:pt-4">
                    <a
                      href={`https://wa.me/918905120550?text=${encodeURIComponent(
                        `Hello! I'm interested in: ${selectedProduct.name} (ID: #${selectedProduct.id}) - Quantity: ${selectedProduct.quantity} ${selectedProduct.unit}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2.5 sm:py-3 px-4 font-medium text-center transition flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      WhatsApp
                    </a>

                    <button
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      className={`flex-1 py-2.5 sm:py-3 px-4 font-medium transition text-sm sm:text-base ${
                        wishlist.includes(selectedProduct.id)
                          ? "bg-red-50 text-red-600 border border-red-200"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <Heart
                        className="w-5 h-5 inline mr-2"
                        fill={
                          wishlist.includes(selectedProduct.id)
                            ? "currentColor"
                            : "none"
                        }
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