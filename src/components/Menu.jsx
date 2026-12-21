import React, { useState } from "react";
import { FiSearch, FiX, FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { menuItems } from "../data/menu";
import MenuCard from "./MenuCard";
import { DietIcon } from "./DietIndicator";

const filters = [
  { value: "all", label: "All" },
  { value: "veg", label: "Veg" },
  { value: "non-veg", label: "Non-Veg" },
];

const Menu = () => {
  const [search, setSearch] = useState("");
  const [diet, setDiet] = useState("all");
  const { cartItems, totalQuantity, totalPrice } = useCart();
  const query = search.trim().toLowerCase();
  const filtered = menuItems.filter(item =>
    (diet === "all" || item.diet === diet) &&
    (item.name + " " + item.description).toLowerCase().includes(query)
  );
  const reset = () => { setSearch(""); setDiet("all"); };
  return (
    <section id="menu" className="section menu-section">
      <div className="shell">
        <div className="section-heading menu-heading">
          <div><h2>Meet the menu.</h2><p>Handcrafted burgers made fresh with love.</p></div>
          <div className="menu-tools">
            <div className="diet-filters" role="group" aria-label="Filter by dietary preference">
              {filters.map(filter => (
                <button className={diet === filter.value ? "diet-filter selected" : "diet-filter"} key={filter.value} aria-pressed={diet === filter.value} onClick={() => setDiet(filter.value)}>
                  {filter.value !== "all" && <DietIcon diet={filter.value} />}{filter.label}
                </button>
              ))}
            </div>
            <div className="menu-search"><FiSearch aria-hidden="true" /><input aria-label="Search burgers" value={search} placeholder="Find a burger" onChange={e => setSearch(e.target.value)} />{search && <button aria-label="Clear search" onClick={() => setSearch("")}><FiX /></button>}</div>
          </div>
        </div>
        {totalQuantity > 0 && (
          <div className="menu-basket" aria-label="Basket summary">
            <div className="basket-previews" aria-hidden="true">
              {cartItems.slice(0,3).map(item => <img key={item.id} src={item.image} alt="" />)}
            </div>
            <div className="basket-dock-info" aria-live="polite"><strong>{totalQuantity} {totalQuantity === 1 ? "item" : "items"} in basket</strong><span>₹{totalPrice.toFixed(2)}</span></div>
            <Link to="/cart" className="basket-dock-link"><FiShoppingBag aria-hidden="true" /> View basket <FiArrowRight aria-hidden="true" /></Link>
          </div>
        )}
        <div className="menu-grid">
          {filtered.map(item => <MenuCard key={item.id} item={item} />)}
        </div>
        {!filtered.length && <p className="no-results" role="status">No burgers match your selection. <button className="text-link" onClick={reset}>Show all burgers</button></p>}
      </div>
    </section>
  );
};
export default Menu;

