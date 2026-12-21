import React, { createContext, useContext, useEffect, useState } from "react";
import { menuItems } from "../data/menu";

export const CartContext = createContext();
export const useCart = () => useContext(CartContext);

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("cartItems") || "[]");
    if (!Array.isArray(stored)) return [];
    return menuItems.flatMap(item => {
      const quantity = stored.filter(entry => entry && Number(entry.id) === item.id && Number.isInteger(entry.quantity) && entry.quantity > 0)
        .reduce((sum, entry) => sum + entry.quantity, 0);
      return quantity ? [{ ...item, quantity: Math.min(99, quantity) }] : [];
    });
  } catch {
    return [];
  }
}

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(readCart);
  useEffect(() => {
    try { localStorage.setItem("cartItems", JSON.stringify(cartItems)); }
    catch { /* The cart remains usable in memory if storage is unavailable. */ }
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems(previous => {
      const existing = previous.find(entry => entry.id === item.id);
      return existing
        ? previous.map(entry => entry.id === item.id ? { ...entry, quantity: Math.min(99, entry.quantity + 1) } : entry)
        : [...previous, { ...item, quantity: 1 }];
    });
  };
  const changeQuantity = (id, delta) => {
    setCartItems(previous => previous.map(entry => entry.id === id ? { ...entry, quantity: Math.min(99, entry.quantity + delta) } : entry).filter(entry => entry.quantity > 0));
  };
  const removeFromCart = id => setCartItems(previous => previous.filter(entry => entry.id !== id));
  const clearCart = () => setCartItems([]);
  const updateQuantity = (id, quantity) => {
    setCartItems(previous => previous.map(entry => entry.id === id ? { ...entry, quantity: Math.max(1, Math.min(99, quantity)) } : entry));
  };
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  return <CartContext.Provider value={{ cartItems, addToCart, changeQuantity, removeFromCart, updateQuantity, clearCart, totalPrice, totalQuantity }}>{children}</CartContext.Provider>;
};
