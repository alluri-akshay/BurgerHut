import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import AdminPage from "./pages/AdminPage";
import { sections, sectionPath } from "./data/routes";

const App = () => (
  <Router>
    <Header />
    <main>
      <Routes>
        {sections.map(section => <Route key={section} path={sectionPath(section)} element={<Home />} />)}
        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
      </Routes>
    </main>
    <Footer />
  </Router>
);
export default App;


