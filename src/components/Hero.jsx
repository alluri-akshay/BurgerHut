import React from "react";
import { motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const Hero = () => {
  const scrollToMenu = (e) => {
    e.preventDefault();
    const section = document.getElementById("menu");
    if (section) {
      window.scrollTo({ top: section.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 20, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-burger.jpg')" }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40 sm:bg-opacity-30" />
      </motion.div>

      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 w-full px-4 sm:px-6 md:px-16 lg:px-24"
      >
        <div className="max-w-xl mx-auto sm:mx-0 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-yellow-400 mb-4 drop-shadow-md leading-tight">
            Welcome to <span className="text-white">Burger Hut</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white mb-8 leading-relaxed drop-shadow">
            Bite into perfection – juicy burgers grilled fresh and fast.  
            Quality ingredients, bold flavors, and a taste that keeps you coming back.
          </p>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToMenu}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold border border-yellow-400 hover:bg-yellow-400 hover:text-[#0f172a] transition duration-300 shadow-md"
          >
            <span className="text-lg">🍔</span> Explore Menu
          </motion.button>
        </div>
      </motion.div>

      {/* Scroll Down Icon */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-yellow-400 text-2xl z-20 cursor-pointer"
        onClick={scrollToMenu}
      >
        <FaChevronDown />
      </motion.div>
    </section>
  );
};

export default Hero;
