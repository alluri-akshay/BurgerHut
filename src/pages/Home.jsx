import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Menu from "../components/Menu";
import Reservation from "../components/Reservation";
import Testimonials from "../components/Testimonials";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";

const Home = () => (
  <>
    <Hero />
    <Menu />
    <About />
    <Reservation />
    <Testimonials />
    <Gallery />
    <Contact />
  </>
);
export default Home;
