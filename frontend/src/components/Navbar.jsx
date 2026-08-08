import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { showSuccessToast } from "../components/CustomToast";
import { useLanguage } from "../contexts/LanguageContext";
import {
  FaBars,
  FaTimes,
  FaLeaf,
  FaCloud,
  FaRupeeSign,
  FaBug,
  FaBook,
  FaHome,
  FaSignOutAlt,
  FaChevronDown,
  FaUser,
  FaCog,
  FaUserCircle,
  FaLanguage,
  FaChartLine,
  FaSeedling,
  FaStore,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { language, switchLanguage, t } = useLanguage();

  // Refs for click outside detection
  const megaMenuRef = React.useRef(null);
  const profileRef = React.useRef(null);
  const languageRef = React.useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close all dropdowns
  const closeAllDropdowns = () => {
    setMegaMenuOpen(false);
    setProfileOpen(false);
    setLanguageOpen(false);
  };

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(event.target) &&
        megaMenuOpen
      ) {
        setMegaMenuOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target) &&
        profileOpen
      ) {
        setProfileOpen(false);
      }
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target) &&
        languageOpen
      ) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [megaMenuOpen, profileOpen, languageOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeAllDropdowns();
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    closeAllDropdowns();
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    // Clear auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem('authToastShown');
    sessionStorage.setItem('justLoggedOut', 'true');
    
    // Close dropdowns
    closeAllDropdowns();
    setMenuOpen(false);
    
    // Show success toast
    showSuccessToast("Logged out successfully");
    
    // Navigate to login after a brief delay to ensure state is cleared
    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 100);
  };

  // Toggle dropdown with single-open logic
  const toggleMegaMenu = () => {
    setMegaMenuOpen(!megaMenuOpen);
    setProfileOpen(false);
    setLanguageOpen(false);
  };

  const toggleProfile = () => {
    setProfileOpen(!profileOpen);
    setMegaMenuOpen(false);
    setLanguageOpen(false);
  };

  const toggleLanguage = () => {
    setLanguageOpen(!languageOpen);
    setMegaMenuOpen(false);
    setProfileOpen(false);
  };

  // New organized navigation structure
  const mainNavItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Farm Tools", icon: <FaSeedling />, isMegaMenu: true },
    { name: "Market", icon: <FaStore />, path: "/marketplace" },
    { name: "Community", icon: <FaUsers />, path: "/forum" },
    { name: "Assistant", icon: <FaLightbulb />, path: "/chatbot" },
  ];

  // Mega menu content organized by categories - SIMPLIFIED
  const megaMenuSections = [
    {
      title: "Crop Management",
      items: [
        { name: "Pest Detection", icon: <FaBug />, path: "/pest-detection", desc: "AI-powered pest identification" },
        { name: "Fertilizer Alerts", icon: <FaLeaf />, path: "/fertilizer-alerts", desc: "Smart fertilizer recommendations" },
        { name: "Weather Insights", icon: <FaCloud />, path: "/weather", desc: "Real-time weather forecasts" },
      ]
    },
    {
      title: "Market Intelligence", 
      items: [
        { name: "Market Prices", icon: <FaRupeeSign />, path: "/market-prices", desc: "Live mandi price updates" },
        { name: "Government Schemes", icon: <FaBook />, path: "/schemes", desc: "Agricultural subsidies & schemes" },
      ]
    },
    {
      title: "Knowledge Center",
      items: [
        { name: "Knowledge Hub", icon: <FaBook />, path: "/knowledge-hub", desc: "Farming guides & articles" },
      ]
    }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`sticky top-0 z-50 text-white transition-all duration-500 glass-nav ${
        scrolled ? "shadow-glow-gradient" : "shadow-glass"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Top Bar */}
        <div className="flex justify-between items-center">
          <Link
            to="/dashboard"
            className="text-xl sm:text-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all duration-250 icon-glow"
          >
            <FaLeaf className="text-2xl sm:text-3xl text-gradient" />
            <span className="text-gradient">{t("AI Smart AgroConnect")}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {mainNavItems.map((item) => (
              item.isMegaMenu ? (
                <div key={item.name} className="relative" ref={megaMenuRef}>
                  <button
                    onClick={toggleMegaMenu}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleMegaMenu();
                      }
                    }}
                    aria-expanded={megaMenuOpen}
                    aria-haspopup="true"
                    className="flex items-center gap-2 px-4 py-2 rounded-button transition-all duration-250 relative group hover:bg-glass-light icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-bg-dark"
                  >
                    {item.icon}
                    {t(item.name)}
                    <FaChevronDown
                      className={`transition-transform duration-250 ${
                        megaMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-primary rounded transition-all duration-250 scale-x-0 group-hover:scale-x-100"></span>
                  </button>
                  
                  {/* Dark-Themed Mega Menu with Unified Colors */}
                  {megaMenuOpen && (
                    <>
                      {/* Backdrop Overlay */}
                      <div 
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        onClick={closeAllDropdowns}
                        aria-hidden="true"
                      />
                      
                      {/* Mega Menu Dropdown */}
                      <div
                        className={`absolute top-full left-0 mt-3 w-80 z-50 transition-all duration-300 ${
                          megaMenuOpen
                            ? "opacity-100 translate-y-0 pointer-events-auto"
                            : "opacity-0 -translate-y-2 pointer-events-none"
                        }`}
                        style={{
                          background: "var(--color-bg-secondary)",
                          border: "1px solid var(--color-border-subtle)",
                          backdropFilter: "blur(12px)",
                          WebkitBackdropFilter: "blur(12px)",
                          borderRadius: "12px",
                          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
                        }}
                        role="menu"
                        aria-label="Farm Tools Menu"
                      >
                        {/* Caret/Arrow */}
                        <div 
                          className="absolute -top-2 left-6 w-4 h-4 rotate-45"
                          style={{
                            background: "var(--color-bg-secondary)",
                            border: "1px solid var(--color-border-subtle)",
                            borderRight: "none",
                            borderBottom: "none",
                          }}
                        />
                        
                        <div className="py-2 relative">
                          {megaMenuSections.map((section, sectionIndex) => (
                            <div key={section.title}>
                              {/* Section Header */}
                              <div className="px-4 py-2 mt-3 first:mt-1">
                                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                                  {t(section.title)}
                                </h3>
                              </div>
                              
                              {/* Section Items */}
                              <div className="px-2">
                                {section.items.map((subItem) => (
                                  <Link
                                    key={subItem.path}
                                    to={subItem.path}
                                    onClick={closeAllDropdowns}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        closeAllDropdowns();
                                      }
                                    }}
                                    role="menuitem"
                                    className={`flex items-start gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-slate-800 ${
                                      isActive(subItem.path)
                                        ? "bg-purple-500/10 text-purple-300"
                                        : "text-slate-100 hover:bg-slate-700"
                                    }`}
                                  >
                                    <span className={`text-base mt-0.5 transition-all duration-200 ${
                                      isActive(subItem.path) 
                                        ? "text-purple-400" 
                                        : "text-slate-400 group-hover:text-slate-300"
                                    }`}>
                                      {subItem.icon}
                                    </span>
                                    <div className="flex-1 min-w-0">
                                      <div className={`font-medium text-sm leading-tight ${
                                        isActive(subItem.path) ? "text-purple-300" : ""
                                      }`}>
                                        {t(subItem.name)}
                                      </div>
                                      <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                                        {t(subItem.desc)}
                                      </div>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                              
                              {/* Divider */}
                              {sectionIndex < megaMenuSections.length - 1 && (
                                <div className="mx-4 my-2 h-px bg-slate-700/50" />
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={closeAllDropdowns}
                  className={`flex items-center gap-2 px-4 py-2 rounded-button transition-all duration-250 relative group icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-bg-dark ${
                    isActive(item.path)
                      ? "bg-gradient-primary text-white font-semibold shadow-glow-purple"
                      : "hover:bg-glass-light"
                  }`}
                >
                  {item.icon}
                  {t(item.name)}
                  <span
                    className={`absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-primary rounded transition-all duration-250 ${
                      isActive(item.path)
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  ></span>
                </Link>
              )
            ))}

            {/* Language Switcher Dropdown */}
            <div className="relative ml-2" ref={languageRef}>
              <button
                onClick={toggleLanguage}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleLanguage();
                  }
                }}
                aria-expanded={languageOpen}
                aria-haspopup="true"
                className="flex items-center gap-2 px-4 py-2 rounded-button transition-all duration-250 hover:bg-glass-light icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-bg-dark"
              >
                <FaLanguage />
                <span>{language === "kannada" ? "ಕನ್ನಡ" : "English"}</span>
                <FaChevronDown
                  className={`transition-transform duration-250 ${
                    languageOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute right-0 top-full mt-3 py-1 min-w-[160px] transition-all duration-300 ${
                  languageOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
                style={{
                  background: "var(--color-bg-secondary)",
                  border: "1px solid var(--color-border-subtle)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "12px",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
                }}
                role="menu"
              >
                <button
                  onClick={() => {
                    switchLanguage("english");
                    setLanguageOpen(false);
                  }}
                  role="menuitem"
                  className={`w-full text-left px-4 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-inset ${
                    language === "english"
                      ? "bg-purple-500/10 text-purple-300 font-semibold"
                      : "text-slate-100 hover:bg-slate-700"
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => {
                    switchLanguage("kannada");
                    setLanguageOpen(false);
                  }}
                  role="menuitem"
                  className={`w-full text-left px-4 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-inset ${
                    language === "kannada"
                      ? "bg-purple-500/10 text-purple-300 font-semibold"
                      : "text-slate-100 hover:bg-slate-700"
                  }`}
                  style={{ fontFamily: "Noto Sans Kannada, sans-serif" }}
                >
                  ಕನ್ನಡ
                </button>
              </div>
            </div>

            {/* User Profile Dropdown */}
            <div className="relative ml-4 pl-4 border-l border-glass-border" ref={profileRef}>
              <button
                onClick={toggleProfile}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleProfile();
                  }
                }}
                aria-expanded={profileOpen}
                aria-haspopup="true"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-primary rounded-full hover:scale-105 transition-all duration-250 shadow-glow-purple icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-bg-dark"
              >
                <FaUserCircle className="text-2xl" />
              </button>
              <div
                className={`absolute right-0 top-full mt-3 py-1 min-w-[200px] transition-all duration-300 ${
                  profileOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
                style={{
                  background: "var(--color-bg-secondary)",
                  border: "1px solid var(--color-border-subtle)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "12px",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
                }}
                role="menu"
              >
                <div className="px-4 py-2 border-b border-slate-700/50">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    Account
                  </p>
                </div>
                <div className="py-1">
                  <Link
                    to="/profile"
                    onClick={closeAllDropdowns}
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-2.5 transition-all duration-200 text-slate-100 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-inset"
                  >
                    <FaUser className="text-slate-400" /> {t("Profile")}
                  </Link>
                  <hr className="my-1 border-slate-700/50" />
                  <button
                    onClick={handleLogout}
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-2.5 transition-all duration-200 w-full text-left font-medium text-red-400 hover:bg-red-500/10 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-inset"
                  >
                    <FaSignOutAlt /> {t("Logout")}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-2xl p-2 hover:bg-glass-light rounded-lg transition-all duration-250 icon-glow"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`${
            menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          } lg:hidden overflow-hidden transition-all duration-350 mt-4`}
        >
          <div className="flex flex-col gap-2 pb-4">
            {/* Main Navigation Items */}
            {mainNavItems.map((item) => (
              item.isMegaMenu ? (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center gap-3 px-4 py-3 rounded-card bg-glass-light">
                    {item.icon}
                    <span className="font-semibold">{t(item.name)}</span>
                  </div>
                  {/* Mobile Mega Menu Items */}
                  {megaMenuSections.map((section) => (
                    <div key={section.title} className="ml-4 space-y-1">
                      <div className="flex items-center gap-2 px-4 py-2 text-sm text-text-secondary">
                        {section.icon}
                        <span className="font-medium">{t(section.title)}</span>
                      </div>
                      {section.items.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          onClick={() => {
                            setMenuOpen(false);
                            closeAllDropdowns();
                          }}
                          className={`flex items-center gap-3 px-6 py-2 rounded-card transition-all duration-250 icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                            isActive(subItem.path)
                              ? "bg-gradient-primary text-white font-semibold shadow-glow-purple"
                              : "hover:bg-glass-light"
                          }`}
                        >
                          {subItem.icon}
                          <span className="text-sm">{t(subItem.name)}</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => {
                    setMenuOpen(false);
                    closeAllDropdowns();
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-card transition-all duration-250 icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    isActive(item.path)
                      ? "bg-gradient-primary text-white font-semibold shadow-glow-purple"
                      : "hover:bg-glass-light"
                  }`}
                >
                  {item.icon}
                  <span>{t(item.name)}</span>
                </Link>
              )
            ))}

            {/* Mobile Profile Actions */}
            <div className="border-t border-glass-border pt-3 mt-3">
              <p className="text-xs uppercase text-text-secondary px-4 mb-2 font-semibold tracking-wide">
                Account
              </p>
              <Link
                to="/profile"
                onClick={() => {
                  setMenuOpen(false);
                  closeAllDropdowns();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-card hover:bg-glass-light transition-all duration-250 icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <FaUser /> {t("Profile")}
              </Link>
              <Link
                to="/dashboard"
                onClick={() => {
                  setMenuOpen(false);
                  closeAllDropdowns();
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-card hover:bg-glass-light transition-all duration-250 icon-glow focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <FaCog /> {t("Settings")}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-card bg-gradient-primary hover:scale-103 transition-all duration-250 w-full text-left mt-2 font-medium shadow-glow-purple focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <FaSignOutAlt /> {t("Logout")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
