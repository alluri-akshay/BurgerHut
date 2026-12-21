import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { QuantityControl } from "./MenuCard";
import DietIndicator from "./DietIndicator";

const money = value => "₹" + Number(value).toFixed(2);
const CartItem = ({ item }) => {
  const { removeFromCart } = useCart();
  return (
    <article className="cart-row">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-info"><DietIndicator diet={item.diet} /><h3>{item.name}</h3><p>{money(item.price)} each</p></div>
      <QuantityControl item={item} />
      <div className="cart-item-total"><span>Item total</span><strong>{money(item.price * item.quantity)}</strong></div>
      <button className="icon-button remove-button" aria-label={"Remove " + item.name} onClick={() => removeFromCart(item.id)}><FiTrash2 /></button>
    </article>
  );
};
export default CartItem;
