import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { sections, sectionPath, sectionForPath } from "../data/routes";

export const navItems = [
  ["home", "Home"], ["menu", "Menu"], ["about", "About"],
  ["reservations", "Reservations"], ["gallery", "Gallery"], ["contact", "Contact"],
];

export const Brand = () => (
  <Link to="/" className="brand" aria-label="Burger Hut home">
    <img src="/images/burgerhut-mark.svg" alt="" width="42" height="42" />
    <span>Burger<span>Hut</span></span>
  </Link>
);

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pageSection = sectionForPath(location.pathname);
  const { totalQuantity } = useCart();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const previousLocation = useRef(null);

  useEffect(() => {
    const legacySection = location.hash.slice(1);
    if (pageSection && sections.includes(legacySection)) {
      navigate(sectionPath(legacySection), { replace: true });
      return;
    }
    const initial = previousLocation.current === null || previousLocation.current === location.key;
    previousLocation.current = location.key;
    let frame;
    const cancel = () => cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const element = pageSection && pageSection !== "home" ? document.getElementById(pageSection) : null;
      const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
      const start = window.scrollY;
      const end = element
        ? Math.max(0, Math.min(document.documentElement.scrollHeight - window.innerHeight, element.getBoundingClientRect().top + start - headerHeight))
        : 0;
      const distance = end - start;
      if (initial || !pageSection || window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(distance) < 2) {
        window.scrollTo({ top: end, behavior: "instant" });
        return;
      }
      const duration = Math.min(320, Math.max(160, Math.abs(distance) / 4));
      const began = performance.now();
      const animate = time => {
        const progress = Math.max(0, Math.min(1, (time - began) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        window.scrollTo({ top: start + distance * eased, behavior: "instant" });
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      cancel();
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [pageSection, location.hash, location.key, navigate]);
  useEffect(() => {
    const update = () => {
      let current = "home";
      const sectionStart = document.querySelector(".site-header")?.getBoundingClientRect().bottom + 2;
      for (const [id] of navItems) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= sectionStart) current = id;
      }
      if (document.getElementById("contact") && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Brand />
        <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {navItems.map(([id,label]) => <Link key={id} to={sectionPath(id)} onClick={() => setOpen(false)} className={pageSection && active === id ? "active" : ""}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="cart-link" to="/cart" onClick={() => setOpen(false)} aria-label={`Cart, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`}>
            <FiShoppingBag aria-hidden="true" /> <span>Basket</span><b>{totalQuantity}</b>
          </Link>
          <button className="icon-button nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
    </header>
  );
};
export default Header;









