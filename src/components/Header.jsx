import React, { useState, useEffect } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaHome,
  FaInfoCircle,
  FaUtensils,
  FaBook,
  FaEnvelope,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";

const navItems = [
  { id: "home", label: "Home", icon: <FaHome /> },
  { id: "about", label: "About", icon: <FaInfoCircle /> },
  { id: "menu", label: "Menu", icon: <FaUtensils /> },
  { id: "reservations", label: "Reservations", icon: <FaBook /> },
  { id: "contact", label: "Contact", icon: <FaEnvelope /> },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { totalQuantity } = useCart();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      let current = "home";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.offsetTop - 100 <= window.scrollY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#030712]/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      } text-white font-poppins overflow-x-hidden`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-6 py-4">
        {/* Logo + Brand */}
        <RouterLink to="/" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
          <span className="text-2xl font-extrabold tracking-wide">
            <span className="text-white">Burger</span>
            <span className="text-yellow-400 ml-1">Hut</span>
          </span>
        </RouterLink>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center space-x-6 ml-auto text-sm tracking-wide">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, `#${item.id}`)}
                className={`relative transition duration-300 pb-1 ${
                  activeSection === item.id
                    ? "text-yellow-400"
                    : "hover:text-yellow-400"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 transition-transform duration-300 transform ${
                    activeSection === item.id
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Cart Icon with badge */}
        <RouterLink
          to="/cart"
          className="relative text-yellow-400 text-xl ml-6 hover:scale-110 transition"
        >
          <FaShoppingCart />
          {totalQuantity > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalQuantity}
            </span>
          )}
        </RouterLink>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden ml-4 text-2xl text-yellow-400"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="fixed top-16 left-0 w-full bg-[#030712]/95 backdrop-blur-md text-white px-6 py-6 shadow-md md:hidden z-40 overflow-x-hidden"
          >
            <ul className="space-y-4 text-lg font-medium">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, `#${item.id}`)}
                    className={`flex items-center gap-3 transition ${
                      activeSection === item.id
                        ? "text-yellow-400"
                        : "hover:text-yellow-400"
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
