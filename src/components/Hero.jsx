import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

const Hero = () => (
  <section className="hero shell" id="home">
    <div className="hero-copy">
      <p className="eyebrow">Fresh from the grill</p>
      <h1>Good food.<br /> <em>Great burgers.</em></h1>
      <p className="hero-description">Bite into perfection. Juicy burgers grilled fresh and fast, with quality ingredients and bold flavors.</p>
      <div className="hero-actions">
        <Link className="button primary" to="/menu">Explore the menu <FiArrowRight /></Link>
        <Link className="text-link" to="/reservations">Book a table <FiArrowUpRight /></Link>
      </div>
    </div>
    <div className="hero-image"><img src="/images/hero/hero-lavender.webp" alt="Classic cheeseburger with beef, melted cheese, lettuce and tomato" fetchPriority="high" /></div>
  </section>
);
export default Hero;


