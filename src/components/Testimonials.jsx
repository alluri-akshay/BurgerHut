import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Vinay Kumar",
    image: "/images/customer1.jpg",
    quote:
      "The burgers here are absolutely amazing! Fresh, juicy, and packed with flavor. Highly recommend!",
  },
  {
    name: "Sneha Verma",
    image: "/images/customer2.jpg",
    quote:
      "Loved the quick service and delicious options. My go-to place for comfort food!",
  },
  {
    name: "Rohan Mehta",
    image: "/images/customer3.jpg",
    quote:
      "Incredible taste and a vibrant vibe! Burger Hut is my weekend ritual now.",
  },
  {
    name: "Ananya Singh",
    image: "/images/customer4.jpg",
    quote:
      "I’m a huge foodie and this place is top-notch. Great service and heavenly burgers!",
  },
];

const fadeVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
};

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="bg-[#0b1120] text-white py-20 px-4 sm:px-8 md:px-12"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4">
          What Our Customers Say
        </h2>
        <p className="text-gray-300 text-lg">
          Real words from our satisfied customers 🍔
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="bg-[#1e293b] p-8 sm:p-10 rounded-xl shadow-xl text-center"
          >
            <div className="flex justify-center mb-4">
              <img
                src={testimonials[current].image}
                alt={`Customer ${testimonials[current].name}`}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-yellow-400 object-cover"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-yellow-400 mb-2">
              {testimonials[current].name}
            </h3>
            <p className="text-gray-200 italic mb-4 max-w-xl mx-auto">
              “{testimonials[current].quote}”
            </p>
            <div className="flex justify-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={`star-${i}`} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center mt-8 px-8 text-yellow-400 text-2xl">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="hover:text-yellow-300 transition duration-200"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="hover:text-yellow-300 transition duration-200"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
