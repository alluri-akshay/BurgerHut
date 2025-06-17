import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="bg-[#0b1120] text-white py-16 px-4 sm:px-6 md:px-12"
    >
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-400 mb-3 sm:mb-4">
          Contact Us
        </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
          Reach out to us anytime – we’re always here to hear from you!
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-start">
        {/* Contact Info */}
        <div className="space-y-8 text-sm sm:text-base">
          <div className="flex items-start gap-4">
            <FaPhone className="text-yellow-400 text-2xl sm:text-3xl animate-pulse mt-1" />
            <div>
              <h4 className="text-lg font-semibold">Phone</h4>
              <p className="text-gray-300">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FaEnvelope className="text-yellow-400 text-2xl sm:text-3xl animate-bounce mt-1" />
            <div>
              <h4 className="text-lg font-semibold">Email</h4>
              <p className="text-gray-300">support@burgerhut.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FaMapMarkerAlt className="text-yellow-400 text-2xl sm:text-3xl animate-bounce-slow mt-1" />
            <div>
              <h4 className="text-lg font-semibold">Address</h4>
              <p className="text-gray-300">
                123 Burger Lane, Hyderabad, Telangana
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#1e293b] rounded-xl p-6 sm:p-8 space-y-5 sm:space-y-6 animate-fade-in shadow-md sm:shadow-xl border border-yellow-400/20 hover:shadow-yellow-500/30 transition-transform duration-500 hover:scale-[1.01]"
        >
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="off"
              className="peer w-full px-4 pt-6 pb-2 bg-transparent border border-gray-500 rounded-md text-white text-sm sm:text-base placeholder-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Name"
            />
            <label className="absolute left-4 top-2 text-gray-400 text-xs sm:text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-yellow-400">
              Name
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="off"
              className="peer w-full px-4 pt-6 pb-2 bg-transparent border border-gray-500 rounded-md text-white text-sm sm:text-base placeholder-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Email"
            />
            <label className="absolute left-4 top-2 text-gray-400 text-xs sm:text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-yellow-400">
              Email
            </label>
          </div>

          {/* Message */}
          <div className="relative">
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
              autoComplete="off"
              className="peer w-full px-4 pt-6 pb-2 bg-transparent border border-gray-500 rounded-md text-white text-sm sm:text-base placeholder-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Message"
            ></textarea>
            <label className="absolute left-4 top-2 text-gray-400 text-xs sm:text-sm peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-yellow-400">
              Message
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-[#0f172a] font-semibold py-3 px-6 rounded-md text-sm sm:text-base transition-all duration-300"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-green-400 text-sm text-center animate-pulse mt-2">
              ✅ Your message has been sent!
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
