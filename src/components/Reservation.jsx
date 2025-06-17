import React from "react";
import { motion } from "framer-motion";

const Reservation = () => {
  return (
    <section
      id="reservations"
      className="bg-[#0f172a] py-20 px-4 sm:px-6 md:px-12 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4">
          Book Your Table
        </h2>
        <p className="text-gray-300 text-base md:text-lg">
          Planning a visit? Reserve your spot in advance and skip the wait!
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#1e293b] p-6 sm:p-8 rounded-xl shadow-lg"
      >
        {/* Name */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Full Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg bg-[#0f172a] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Email
          </label>
          <input
            type="email"
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-lg bg-[#0f172a] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Date
          </label>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-lg bg-[#0f172a] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Time
          </label>
          <input
            type="time"
            className="w-full px-4 py-3 rounded-lg bg-[#0f172a] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Guests */}
        <div className="md:col-span-2">
          <label className="block mb-2 text-sm font-semibold text-gray-300">
            Number of Guests
          </label>
          <input
            type="number"
            placeholder="2"
            min="1"
            className="w-full px-4 py-3 rounded-lg bg-[#0f172a] text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-yellow-400 text-[#0f172a] font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-yellow-300 transition-all duration-300"
          >
            Reserve Now
          </motion.button>
        </div>
      </motion.form>
    </section>
  );
};

export default Reservation;
