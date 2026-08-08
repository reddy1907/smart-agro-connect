import React, { useMemo, useState, useEffect, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import ProductCard from "../components/ProductCard";
import { FaFilter, FaTimes } from "react-icons/fa";

const products = [
  {
    id: "seed-1",
    title: "Hybrid Maize Seeds (110-120 days)",
    category: "Seeds",
    crop: "Maize",
    brand: "AgriPrime",
    price: 1850,
    unit: "20kg bag",
    stock: "In stock",
    qualityGrade: "Certified",
    organic: false,
    delivery: ["Home", "Pickup"],
    region: "Maharashtra",
    seller: "Kisan Seeds Co.",
    rating: 4.6,
    reviews: 128,
    badges: ["Verified seller", "Lab-tested"],
    moq: "2 bags",
    images: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "High-germination hybrid suited for Kharif with good standability.",
  },
  {
    id: "fert-1",
    title: "NPK 10:26:26 Fertilizer",
    category: "Fertilizers",
    crop: "Paddy",
    brand: "Nutrimax",
    price: 1325,
    unit: "50kg bag",
    stock: "In stock",
    qualityGrade: "A",
    organic: false,
    delivery: ["Home"],
    region: "Telangana",
    seller: "AgroMart",
    rating: 4.4,
    reviews: 96,
    badges: ["Verified seller"],
    moq: "1 bag",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "Balanced starter dose for paddy with assured nutrient release.",
  },
  {
    id: "pest-1",
    title: "Bio Pesticide - Neem Extract 1500 ppm",
    category: "Pesticides",
    crop: "Multi-crop",
    brand: "GreenShield",
    price: 520,
    unit: "1L",
    stock: "In stock",
    qualityGrade: "Organic",
    organic: true,
    delivery: ["Home", "Pickup"],
    region: "Karnataka",
    seller: "EcoFarm Inputs",
    rating: 4.7,
    reviews: 74,
    badges: ["Certified Organic", "Verified seller"],
    moq: "2 bottles",
    images: [
      "https://images.unsplash.com/photo-1441123694162-e54a981ceba3?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "Broad-spectrum bio-control, safe on beneficial insects when used as directed.",
  },
  {
    id: "tool-1",
    title: "Stainless Steel Hoe + Weeder Kit",
    category: "Tools",
    crop: "Vegetables",
    brand: "FieldPro",
    price: 1450,
    unit: "kit",
    stock: "Limited",
    qualityGrade: "A",
    organic: false,
    delivery: ["Home"],
    region: "MP",
    seller: "Rural Tools Hub",
    rating: 4.3,
    reviews: 52,
    badges: ["Verified seller"],
    moq: "1 kit",
    images: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60",
    ],
    description: "Ergonomic hand tools for small plots and kitchen gardens.",
  },
  {
    id: "machine-1",
    title: "Mini Power Tiller 7HP with Warranty",
    category: "Machines",
    crop: "Multi-crop",
    brand: "AgroMech",
    price: 78000,
    unit: "unit",
    stock: "Pre-order",
    qualityGrade: "OEM",
    organic: false,
    delivery: ["Home"],
    region: "Gujarat",
    seller: "Mechanize Agro",
    rating: 4.5,
    reviews: 33,
    badges: ["Verified seller", "Warranty"],
    moq: "1",
    images: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "Fuel-efficient tiller with rotary blades; includes 1-year on-site warranty.",
  },
  {
    id: "irrig-1",
    title: "Drip Irrigation Starter Kit (0.5 acre)",
    category: "Irrigation",
    crop: "Tomato",
    brand: "DripSmart",
    price: 12500,
    unit: "kit",
    stock: "In stock",
    qualityGrade: "A",
    organic: false,
    delivery: ["Home", "Pickup"],
    region: "Karnataka",
    seller: "Irritech",
    rating: 4.6,
    reviews: 58,
    badges: ["Verified seller"],
    moq: "1 kit",
    images: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "Complete drip set with laterals, filters, venturi, and fittings for 0.5 acre.",
  },
  {
    id: "crop-1",
    title: "Fresh Turmeric Fingers - Grade A",
    category: "Crops",
    crop: "Turmeric",
    brand: "FarmGate",
    price: 12500,
    unit: "quintal",
    stock: "Ready to ship",
    qualityGrade: "A",
    organic: true,
    delivery: ["Pickup", "Home"],
    region: "Hassan",
    seller: "SowGrow Farms",
    rating: 4.8,
    reviews: 61,
    badges: ["Verified seller", "Organic"],
    moq: "2 quintals",
    images: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "Curcumin-rich turmeric, cleaned and sorted, moisture within spec.",
  },
  {
    id: "organic-1",
    title: "Vermicompost - Sieved",
    category: "Organic Products",
    crop: "Multi-crop",
    brand: "BioGrow",
    price: 14,
    unit: "kg (min 200 kg)",
    stock: "In stock",
    qualityGrade: "Organic",
    organic: true,
    delivery: ["Home"],
    region: "UP",
    seller: "EarthCare Organics",
    rating: 4.5,
    reviews: 89,
    badges: ["Certified Organic", "Verified seller"],
    moq: "200 kg",
    images: [
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=60",
    ],
    description:
      "Moisture-balanced vermicompost, ideal for vegetables and orchards.",
  },
];

const categories = [
  "All",
  "Seeds",
  "Fertilizers",
  "Pesticides",
  "Tools",
  "Machines",
  "Irrigation",
  "Crops",
  "Organic Products",
];

const deliveryOptions = ["Home", "Pickup"];

const Marketplace = () => {
  const { t } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState(t("All"));
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    crop: "",
    region: "",
    brand: "",
    organic: "",
    delivery: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
  });
  const [compare, setCompare] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterSheetRef = useRef(null);
  const startYRef = useRef(0);
  const currentYRef = useRef(0);

  const categories = [
    t("All"),
    t("Seeds"),
    t("Fertilizers"),
    t("Pesticides"),
    t("Tools"),
    t("Machines"),
    t("Irrigation"),
    t("Crops"),
    t("Organic Products"),
  ];

  const deliveryOptions = [t("Home"), t("Pickup")];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory)
        return false;

      if (q) {
        const hay =
          `${item.title} ${item.crop} ${item.brand} ${item.category} ${item.region}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (
        filters.crop &&
        !item.crop.toLowerCase().includes(filters.crop.toLowerCase())
      )
        return false;
      if (
        filters.region &&
        !item.region.toLowerCase().includes(filters.region.toLowerCase())
      )
        return false;
      if (
        filters.brand &&
        !item.brand.toLowerCase().includes(filters.brand.toLowerCase())
      )
        return false;
      if (filters.delivery && !item.delivery.includes(filters.delivery))
        return false;
      if (filters.organic === "organic" && !item.organic) return false;
      if (filters.organic === "non" && item.organic) return false;

      if (filters.rating) {
        const minRating = Number(filters.rating);
        if (Number(item.rating || 0) < minRating) return false;
      }

      if (filters.minPrice && Number(item.price) < Number(filters.minPrice))
        return false;
      if (filters.maxPrice && Number(item.price) > Number(filters.maxPrice))
        return false;

      return true;
    });
  }, [search, selectedCategory, filters]);

  const toggleCompare = (id) => {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev; // cap at 3
      return [...prev, id];
    });
  };

  const compareItems = products.filter((p) => compare.includes(p.id));

  const handleFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Close filter sheet on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isFilterOpen) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isFilterOpen]);

  // Prevent body scroll when filter sheet is open
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFilterOpen]);

  // Touch handlers for swipe-to-close
  const handleTouchStart = (e) => {
    startYRef.current = e.touches[0].clientY;
    currentYRef.current = 0;
  };

  const handleTouchMove = (e) => {
    const currentY = e.touches[0].clientY;
    const diff = currentY - startYRef.current;
    
    // Only allow downward swipe
    if (diff > 0) {
      currentYRef.current = diff;
      if (filterSheetRef.current) {
        filterSheetRef.current.style.transform = `translateY(${diff}px)`;
      }
    }
  };

  const handleTouchEnd = () => {
    // Close if swiped down more than 100px
    if (currentYRef.current > 100) {
      setIsFilterOpen(false);
    }
    
    // Reset transform
    if (filterSheetRef.current) {
      filterSheetRef.current.style.transform = "";
    }
    
    startYRef.current = 0;
    currentYRef.current = 0;
  };

  const activeFilterCount = Object.values(filters).filter(v => v !== "").length;

  return (
    <div className="glass-card rounded-card shadow-glow-gradient p-6 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-purple-400 font-semibold">
              {t("Marketplace")}
            </p>
            <h1 className="text-3xl font-bold text-white">
              {t("Shop trusted agri inputs and produce")}
            </h1>
            <p className="text-gray-300 mt-1 max-w-2xl">
              {t(
                "Compare certified inputs, contact verified sellers, and order with delivery clarity—without leaving AI Smart AgroConnect.",
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-2 glass-card rounded-card flex items-center gap-2">
              <span className="text-xs font-semibold text-gray-400">
                {t("Trust")}
              </span>
              <span className="text-sm text-white">
                {t("Verified sellers, badges, and reviews")}
              </span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[320px,1fr] gap-6 items-start">
          {/* Desktop Filters - Hidden on mobile */}
          <aside className="hidden lg:block glass-card rounded-card p-4 sticky top-24">
            <h3 className="text-lg font-semibold mb-3 text-white">
              {t("Categories")}
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={`px-3 py-2 rounded-button text-sm transition-all duration-250 hover:scale-105 ${
                    selectedCategory === cat
                      ? "bg-gradient-primary text-white shadow-glow-purple"
                      : "glass-card text-white hover:bg-gradient-primary hover:shadow-glow-purple"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder={t("Search products, crops, brands")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              />
              <input
                type="text"
                placeholder={t("Crop")}
                value={filters.crop}
                onChange={(e) => handleFilter("crop", e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              />
              <input
                type="text"
                placeholder={t("Region/state")}
                value={filters.region}
                onChange={(e) => handleFilter("region", e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              />
              <input
                type="text"
                placeholder={t("Brand")}
                value={filters.brand}
                onChange={(e) => handleFilter("brand", e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder={t("Min price")}
                  value={filters.minPrice}
                  onChange={(e) => handleFilter("minPrice", e.target.value)}
                  className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
                />
                <input
                  type="number"
                  placeholder={t("Max price")}
                  value={filters.maxPrice}
                  onChange={(e) => handleFilter("maxPrice", e.target.value)}
                  className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
                />
              </div>
              <select
                value={filters.delivery}
                onChange={(e) => handleFilter("delivery", e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              >
                <option value="" className="bg-gray-800">
                  {t("Delivery type")}
                </option>
                {deliveryOptions.map((d) => (
                  <option key={d} value={d} className="bg-gray-800">
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={filters.organic}
                onChange={(e) => handleFilter("organic", e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              >
                <option value="" className="bg-gray-800">
                  {t("Organic / Non-organic")}
                </option>
                <option value="organic" className="bg-gray-800">
                  {t("Organic")}
                </option>
                <option value="non" className="bg-gray-800">
                  {t("Non-organic")}
                </option>
              </select>
              <select
                value={filters.rating}
                onChange={(e) => handleFilter("rating", e.target.value)}
                className="w-full px-4 py-2 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250"
              >
                <option value="" className="bg-gray-800">
                  {t("Min rating")}
                </option>
                <option value="4.5" className="bg-gray-800">
                  4.5+
                </option>
                <option value="4.0" className="bg-gray-800">
                  4.0+
                </option>
                <option value="3.5" className="bg-gray-800">
                  3.5+
                </option>
              </select>
            </div>
          </aside>

          {/* Mobile Filter Button - Fixed at bottom */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="lg:hidden fixed bottom-6 right-6 z-30 bg-gradient-primary text-white p-4 rounded-full shadow-glow-purple flex items-center gap-2 min-h-[56px] min-w-[56px] justify-center"
            aria-label={t("Open filters")}
          >
            <FaFilter className="text-lg" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Mobile Filter Bottom Sheet */}
          {isFilterOpen && (
            <>
              {/* Backdrop */}
              <div
                className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fadeIn"
                onClick={() => setIsFilterOpen(false)}
                aria-hidden="true"
              />

              {/* Bottom Sheet */}
              <div
                ref={filterSheetRef}
                className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary rounded-t-3xl shadow-2xl max-h-[85vh] flex flex-col animate-slideUp"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                role="dialog"
                aria-modal="true"
                aria-labelledby="filter-sheet-title"
              >
                {/* Drag Handle */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-12 h-1 bg-gray-600 rounded-full" aria-hidden="true" />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
                  <h2 id="filter-sheet-title" className="text-xl font-semibold text-white">
                    {t("Filters")}
                  </h2>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="p-2 hover:bg-gray-700 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={t("Close filters")}
                  >
                    <FaTimes className="text-xl text-gray-400" />
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {/* Categories */}
                  <div>
                    <h3 className="text-sm font-semibold mb-3 text-gray-400 uppercase tracking-wide">
                      {t("Categories")}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          aria-pressed={selectedCategory === cat}
                          className={`px-4 py-3 rounded-button text-sm transition-all duration-250 min-h-[44px] ${
                            selectedCategory === cat
                              ? "bg-gradient-primary text-white shadow-glow-purple"
                              : "glass-card text-white hover:bg-gradient-primary hover:shadow-glow-purple"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Search */}
                  <div>
                    <label htmlFor="mobile-search" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Search")}
                    </label>
                    <input
                      id="mobile-search"
                      type="text"
                      placeholder={t("Search products, crops, brands")}
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    />
                  </div>

                  {/* Crop */}
                  <div>
                    <label htmlFor="mobile-crop" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Crop")}
                    </label>
                    <input
                      id="mobile-crop"
                      type="text"
                      placeholder={t("Crop")}
                      value={filters.crop}
                      onChange={(e) => handleFilter("crop", e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    />
                  </div>

                  {/* Region */}
                  <div>
                    <label htmlFor="mobile-region" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Region")}
                    </label>
                    <input
                      id="mobile-region"
                      type="text"
                      placeholder={t("Region/state")}
                      value={filters.region}
                      onChange={(e) => handleFilter("region", e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    />
                  </div>

                  {/* Brand */}
                  <div>
                    <label htmlFor="mobile-brand" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Brand")}
                    </label>
                    <input
                      id="mobile-brand"
                      type="text"
                      placeholder={t("Brand")}
                      value={filters.brand}
                      onChange={(e) => handleFilter("brand", e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    />
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide">
                      {t("Price Range")}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        placeholder={t("Min price")}
                        value={filters.minPrice}
                        onChange={(e) => handleFilter("minPrice", e.target.value)}
                        className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                      />
                      <input
                        type="number"
                        placeholder={t("Max price")}
                        value={filters.maxPrice}
                        onChange={(e) => handleFilter("maxPrice", e.target.value)}
                        className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* Delivery */}
                  <div>
                    <label htmlFor="mobile-delivery" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Delivery")}
                    </label>
                    <select
                      id="mobile-delivery"
                      value={filters.delivery}
                      onChange={(e) => handleFilter("delivery", e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    >
                      <option value="" className="bg-gray-800">
                        {t("Delivery type")}
                      </option>
                      {deliveryOptions.map((d) => (
                        <option key={d} value={d} className="bg-gray-800">
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Organic */}
                  <div>
                    <label htmlFor="mobile-organic" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Type")}
                    </label>
                    <select
                      id="mobile-organic"
                      value={filters.organic}
                      onChange={(e) => handleFilter("organic", e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    >
                      <option value="" className="bg-gray-800">
                        {t("Organic / Non-organic")}
                      </option>
                      <option value="organic" className="bg-gray-800">
                        {t("Organic")}
                      </option>
                      <option value="non" className="bg-gray-800">
                        {t("Non-organic")}
                      </option>
                    </select>
                  </div>

                  {/* Rating */}
                  <div>
                    <label htmlFor="mobile-rating" className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-wide block">
                      {t("Rating")}
                    </label>
                    <select
                      id="mobile-rating"
                      value={filters.rating}
                      onChange={(e) => handleFilter("rating", e.target.value)}
                      className="w-full px-4 py-3 glass-input rounded-button focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-250 min-h-[44px]"
                    >
                      <option value="" className="bg-gray-800">
                        {t("Min rating")}
                      </option>
                      <option value="4.5" className="bg-gray-800">
                        4.5+
                      </option>
                      <option value="4.0" className="bg-gray-800">
                        4.0+
                      </option>
                      <option value="3.5" className="bg-gray-800">
                        3.5+
                      </option>
                    </select>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 border-t border-gray-700 flex gap-3">
                  <button
                    onClick={() => {
                      setFilters({
                        crop: "",
                        region: "",
                        brand: "",
                        organic: "",
                        delivery: "",
                        minPrice: "",
                        maxPrice: "",
                        rating: "",
                      });
                      setSelectedCategory(t("All"));
                      setSearch("");
                    }}
                    className="flex-1 px-4 py-3 border border-gray-600 text-gray-300 rounded-button hover:bg-gray-700 transition-all duration-250 font-medium min-h-[48px]"
                  >
                    {t("Clear All")}
                  </button>
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="flex-1 px-4 py-3 bg-gradient-primary text-white rounded-button font-medium hover:shadow-glow-purple transition-all duration-250 min-h-[48px]"
                  >
                    {t("Apply Filters")}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Main content */}
          <section className="space-y-6">
            <div className="glass-card rounded-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    {t("Product Feed")}
                  </h2>
                  <p className="text-sm text-gray-400">
                    {filtered.length} {t("items")}
                  </p>
                </div>
                {compare.length > 0 && (
                  <span className="text-sm text-purple-400 font-semibold">
                    {compare.length} {t("selected for comparison (max 3)")}
                  </span>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mt-4">
                {filtered.map((item) => (
                  <ProductCard key={item.id} item={item} compare={compare} toggleCompare={toggleCompare} t={t} />
                ))}
              </div>
            </div>

            {compareItems.length > 0 && (
              <div className="glass-card rounded-card p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white">
                    {t("Comparison")}
                  </h3>
                  <span className="text-sm text-gray-400">
                    {t("Select up to 3 items")}
                  </span>
                </div>
                <div className="overflow-auto">
                  <table className="min-w-full text-sm text-left">
                    <thead className="bg-gray-800 text-gray-300">
                      <tr>
                        <th className="px-3 py-2">{t("Item")}</th>
                        <th className="px-3 py-2">{t("Price")}</th>
                        <th className="px-3 py-2">{t("Delivery")}</th>
                        <th className="px-3 py-2">{t("Stock")}</th>
                        <th className="px-3 py-2">{t("Rating")}</th>
                        <th className="px-3 py-2">{t("Badges")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareItems.map((c) => (
                        <tr
                          key={c.id}
                          className="border-b border-gray-700 last:border-0"
                        >
                          <td className="px-3 py-2 font-semibold text-white">
                            {c.title}
                          </td>
                          <td className="px-3 py-2 text-white">
                            ₹{c.price} / {c.unit}
                          </td>
                          <td className="px-3 py-2 text-gray-300">
                            {c.delivery.join(", ")}
                          </td>
                          <td className="px-3 py-2 text-gray-300">{c.stock}</td>
                          <td className="px-3 py-2 text-yellow-400">
                            ★ {c.rating}
                          </td>
                          <td className="px-3 py-2 text-gray-300">
                            {c.badges.join(", ")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass-card rounded-card p-6">
                <h3 className="text-lg font-semibold mb-2 text-white">
                  {t("Buyer workflow")}
                </h3>
                <ol className="space-y-1 text-sm text-gray-300">
                  <li>
                    1) {t("Search & filter by crop, region, price, delivery.")}
                  </li>
                  <li>
                    2) {t("Compare up to 3 items and open product details.")}
                  </li>
                  <li>3) {t("Contact seller via in-platform messaging.")}</li>
                  <li>
                    4){" "}
                    {t(
                      "Place order with quantity, delivery, and payment preferences.",
                    )}
                  </li>
                  <li>5) {t("Track order status and receive updates.")}</li>
                </ol>
              </div>
              <div className="glass-card rounded-card p-6">
                <h3 className="text-lg font-semibold mb-2 text-white">
                  {t("Seller workflow")}
                </h3>
                <ol className="space-y-1 text-sm text-gray-300">
                  <li>
                    1){" "}
                    {t("List product with price, stock, delivery, and badges.")}
                  </li>
                  <li>2) {t("Add photos, specs, and quality proofs.")}</li>
                  <li>3) {t("Manage stock and respond to buyer Q&A.")}</li>
                  <li>4) {t("Track orders and fulfillment performance.")}</li>
                  <li>
                    5){" "}
                    {t(
                      "View analytics: views, conversions, regions, cancellations.",
                    )}
                  </li>
                </ol>
              </div>
            </div>

            <div className="glass-card rounded-card p-6">
              <h3 className="text-lg font-semibold mb-2 text-white">
                {t("Safety & trust")}
              </h3>
              <div className="grid md:grid-cols-3 gap-3 text-sm">
                <div className="glass-card rounded-card p-3 border border-green-500 border-opacity-30">
                  <p className="font-semibold text-green-400">
                    {t("Verified sellers")}
                  </p>
                  <p className="text-gray-300">
                    {t(
                      "Document checks, badges on cards, visible last-updated date.",
                    )}
                  </p>
                </div>
                <div className="glass-card rounded-card p-3 border border-yellow-500 border-opacity-30">
                  <p className="font-semibold text-yellow-400">
                    {t("Quality & reviews")}
                  </p>
                  <p className="text-gray-300">
                    {t(
                      "Quality grade, certifications, ratings with photos, dispute link.",
                    )}
                  </p>
                </div>
                <div className="glass-card rounded-card p-3 border border-blue-500 border-opacity-30">
                  <p className="font-semibold text-blue-400">
                    {t("Clarity before order")}
                  </p>
                  <p className="text-gray-300">
                    {t(
                      "Delivery type, ETA, returns/warranty (if applicable), total cost preview.",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
