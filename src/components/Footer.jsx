import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0b1120] text-white pt-14 pb-8 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

        {/* Logo & Description */}
        <div>
          <h3 className="text-3xl font-bold text-yellow-400 mb-4">Burger Hut</h3>
          <p className="text-gray-400 mb-6">
            Delicious handcrafted burgers made with love. <br className="hidden sm:block" />
            Satisfy your cravings with our mouthwatering menu.
          </p>
          <div className="flex justify-center md:justify-start gap-4 text-yellow-400 text-xl">
            <a href="#" aria-label="Facebook" rel="noopener noreferrer">
              <FaFacebookF className="hover:text-white transition" />
            </a>
            <a href="#" aria-label="Instagram" rel="noopener noreferrer">
              <FaInstagram className="hover:text-white transition" />
            </a>
            <a href="#" aria-label="Twitter" rel="noopener noreferrer">
              <FaTwitter className="hover:text-white transition" />
            </a>
            <a href="#" aria-label="YouTube" rel="noopener noreferrer">
              <FaYoutube className="hover:text-white transition" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-yellow-400 mb-4">Quick Links</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#about" className="hover:text-yellow-300 transition">About</a></li>
            <li><a href="#menu" className="hover:text-yellow-300 transition">Menu</a></li>
            <li><a href="#reservation" className="hover:text-yellow-300 transition">Reservation</a></li>
            <li><a href="#contact" className="hover:text-yellow-300 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-yellow-400 mb-4">Contact Info</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex justify-center md:justify-start items-center gap-3">
              <FaMapMarkerAlt className="text-yellow-400" />
              <span className="text-sm sm:text-base">
                123 Burger Lane, Hyderabad, Telangana
              </span>
            </li>
            <li className="flex justify-center md:justify-start items-center gap-3">
              <FaPhoneAlt className="text-yellow-400" />
              +91 98765 43210
            </li>
            <li className="flex justify-center md:justify-start items-center gap-3">
              <FaEnvelope className="text-yellow-400" />
              support@burgerhut.com
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-xs sm:text-sm">
        &copy; {new Date().getFullYear()} Burger Hut. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
