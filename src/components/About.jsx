import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const About = () => (
  <section id="about" className="section shell about">
    <div className="about-photo"><img src="/images/about/about-burger.jpg" alt="Burger Hut handcrafted burger" loading="lazy" /></div>
    <div className="about-copy">
      <p className="eyebrow"><span /> About Burger Hut</p>
      <h2>Where flavor<br /> meets fire.</h2>
      <p>Welcome to Burger Hut — where flavor meets fire. We serve up handcrafted burgers made with premium ingredients, juicy patties, and our signature sauces.</p>
      <p>Whether you're a classic cheeseburger fan or looking for something bold and new, we promise a mouthwatering experience every time you visit.</p>
      <Link className="text-link" to="/menu">Find your favorite <FiArrowUpRight /></Link>
    </div>
  </section>
);
export default About;

