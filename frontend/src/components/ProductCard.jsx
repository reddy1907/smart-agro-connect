import React, { useState } from "react";
import { 
  FaStar, 
  FaShieldAlt, 
  FaLeaf, 
  FaTruck, 
  FaMapMarkerAlt,
  FaInfoCircle,
  FaChevronDown,
  FaChevronUp
} from "react-icons/fa";

const ProductCard = ({ item, compare, toggleCompare, t }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // Essential info (always visible)
  const essentialInfo = {
    title: item.title,
    price: item.price,
    unit: item.unit,
    category: item.category,
    stock: item.stock,
    rating: item.rating,
    reviews: item.reviews,
    organic: item.organic,
    verified: item.badges.includes("Verified seller")
  };

  // Secondary info (hover/click to reveal)
  const secondaryInfo = {
    crop: item.crop,
    brand: item.brand,
    region: item.region,
    seller: item.seller,
    delivery: item.delivery,
    qualityGrade: item.qualityGrade,
    moq: item.moq,
    badges: item.badges.filter(b => b !== "Verified seller"),
    description: item.description
  };

  const getStockColor = (stock) => {
    if (stock === "In stock") return "text-green-400 bg-green-500/20";
    if (stock === "Limited") return "text-yellow-400 bg-yellow-500/20";
    if (stock === "Pre-order") return "text-blue-400 bg-blue-500/20";
    return "text-gray-400 bg-gray-500/20";
  };

  return (
    <article 
      className="glass-card rounded-card p-5 transition-all duration-300 group hover:shadow-glow-gradient hover:border-purple-500/50 relative overflow-hidden"
      onMouseEnter={() => setShowDetails(true)}
      onMouseLeave={() => setShowDetails(false)}
    >
      {/* Compare Checkbox - Top Right */}
      <label className="absolute top-4 right-4 flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer z-10">
        <input
          type="checkbox"
          checked={compare.includes(item.id)}
          onChange={() => toggleCompare(item.id)}
          className="accent-purple-600 w-4 h-4"
        />
        <span className="hidden sm:inline">{t("Compare")}</span>
      </label>

      {/* Essential Info Layer */}
      <div className="space-y-4">
        {/* Header */}
        <div className="pr-16">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs uppercase font-semibold text-purple-400 tracking-wide">
              {essentialInfo.category}
            </span>
            {essentialInfo.organic && (
              <FaLeaf className="text-green-400 text-xs" title={t("Organic")} />
            )}
            {essentialInfo.verified && (
              <FaShieldAlt className="text-blue-400 text-xs" title={t("Verified Seller")} />
            )}
          </div>
          <h3 className="text-lg font-semibold text-white leading-tight line-clamp-2">
            {essentialInfo.title}
          </h3>
        </div>

        {/* Price & Stock */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              ₹{essentialInfo.price.toLocaleString()}
            </span>
            <span className="text-sm text-gray-400">
              /{essentialInfo.unit}
            </span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStockColor(essentialInfo.stock)}`}>
            {t(essentialInfo.stock)}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <FaStar className="text-yellow-400 text-sm" />
            <span className="font-semibold text-white">{essentialInfo.rating}</span>
          </div>
          <span className="text-xs text-gray-400">
            ({essentialInfo.reviews} {t("reviews")})
          </span>
        </div>

        {/* Expand Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors w-full justify-center py-2 border-t border-gray-700/50"
        >
          <FaInfoCircle className="text-xs" />
          <span>{isExpanded ? t("Less details") : t("More details")}</span>
          {isExpanded ? <FaChevronUp className="text-xs" /> : <FaChevronDown className="text-xs" />}
        </button>
      </div>

      {/* Hover Overlay - Quick Details */}
      <div className={`absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/90 to-transparent p-5 transition-all duration-300 ${
        showDetails && !isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col justify-end h-full space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <FaMapMarkerAlt className="text-blue-400 text-xs" />
              <span className="text-white">{secondaryInfo.region}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-300">{secondaryInfo.brand}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <FaTruck className="text-orange-400 text-xs" />
              <span className="text-white">{secondaryInfo.delivery.join(", ")}</span>
            </div>
            <p className="text-sm text-gray-300 line-clamp-2">
              {secondaryInfo.description}
            </p>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      <div className={`transition-all duration-300 overflow-hidden ${
        isExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
      }`}>
        <div className="space-y-4 pt-4 border-t border-gray-700/50">
          {/* Seller Info */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">{secondaryInfo.seller}</p>
              <p className="text-xs text-gray-400">{t("Seller")}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-white">{secondaryInfo.crop}</p>
              <p className="text-xs text-gray-400">{t("Crop")}</p>
            </div>
          </div>

          {/* Quality & MOQ */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">{t("Quality Grade")}</p>
              <span className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs">
                {secondaryInfo.qualityGrade}
              </span>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">{t("Min. Order")}</p>
              <span className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs">
                {secondaryInfo.moq}
              </span>
            </div>
          </div>

          {/* Delivery Options */}
          <div>
            <p className="text-xs text-gray-400 mb-2">{t("Delivery Options")}</p>
            <div className="flex gap-2">
              {secondaryInfo.delivery.map((option) => (
                <span
                  key={option}
                  className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded text-xs"
                >
                  {t(option)}
                </span>
              ))}
            </div>
          </div>

          {/* Additional Badges */}
          {secondaryInfo.badges.length > 0 && (
            <div>
              <p className="text-xs text-gray-400 mb-2">{t("Certifications")}</p>
              <div className="flex flex-wrap gap-2">
                {secondaryInfo.badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <p className="text-xs text-gray-400 mb-2">{t("Description")}</p>
            <p className="text-sm text-gray-300 leading-relaxed">
              {secondaryInfo.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button className="flex-1 bg-gradient-primary text-white py-2 px-4 rounded-button font-medium hover:shadow-glow-purple transition-all duration-250">
              {t("Contact Seller")}
            </button>
            <button className="px-4 py-2 border border-purple-500/50 text-purple-400 rounded-button hover:bg-purple-500/10 transition-all duration-250">
              {t("Save")}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;