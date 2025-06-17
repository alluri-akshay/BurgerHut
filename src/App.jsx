// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Reservation from "./components/Reservation";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";

import CartPage from "./pages/CartPage";


const App = () => {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Menu />
                <Reservation />
                <Testimonials />
                <Gallery />
                <Contact />
              </>
            }
          />

          {/* Cart Page */}
          <Route path="/cart" element={<CartPage />} />

        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
