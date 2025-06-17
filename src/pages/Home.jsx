import React, { useState } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Menu from "../components/Menu";
import Reservation from "../components/Reservation";
import Testimonials from "../components/Testimonials";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    const newCart = [...cart];
    const existingIndex = newCart.findIndex((i) => i.name === item.name);

    if (existingIndex !== -1) {
      newCart[existingIndex].quantity =
        (newCart[existingIndex].quantity || 1) + 1;
    } else {
      newCart.push({ ...item, quantity: 1 });
    }

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  return (
    <>
      <Hero />
      <About />
      <Menu onAddToCart={handleAddToCart} />
      <Reservation />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
