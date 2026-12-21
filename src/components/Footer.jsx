import React from "react";
import { Link } from "react-router-dom";
import { Brand } from "./Header";
const Footer = () => (
  <footer className="site-footer">
    <div className="shell">
      <div className="footer-grid">
        <div><Brand /><p>Delicious handcrafted burgers made with love. Satisfy your cravings with our mouthwatering menu.</p><Link to="/menu" className="footer-menu-link">Explore the menu →</Link></div>
        <div><h3>Explore</h3><Link to="/menu">Menu</Link><Link to="/about">About</Link><Link to="/reservations">Reservations</Link><Link to="/testimonials">Testimonials</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link><Link to="/admin">Admin dashboard</Link></div>
        <div><h3>Get in touch</h3><p>123 Burger Lane, Hyderabad, Telangana</p><a href="tel:+919876543210">+91 98765 43210</a><a href="mailto:support@burgerhut.com">support@burgerhut.com</a></div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Burger Hut. All rights reserved.</div>
    </div>
  </footer>
);
export default Footer;




