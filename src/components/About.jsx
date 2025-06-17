import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#0b1120] py-20 px-4 sm:px-8 md:px-16 lg:px-32 text-white overflow-x-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img
            src="/images/aboutBurger.jpg"
            alt="About Burger Hut"
            className="rounded-2xl shadow-2xl border-4 border-yellow-400 w-full object-cover"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-400 mb-6 leading-tight">
            About <span className="text-white">Burger Hut</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 mb-4 leading-relaxed">
            Welcome to <span className="text-yellow-400 font-semibold">Burger Hut</span> — where flavor meets fire.
            We serve up handcrafted burgers made with premium ingredients, juicy patties,
            and our signature sauces.
          </p>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Whether you're a classic cheeseburger fan or looking for something bold and new,
            we promise a mouthwatering experience every time you visit.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
