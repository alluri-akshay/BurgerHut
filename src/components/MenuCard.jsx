import React from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import DietIndicator from "./DietIndicator";

export const QuantityControl = ({ item }) => {
  const { changeQuantity } = useCart();
  return (
    <div className="quantity-control">
      <button aria-label={"Decrease quantity of " + item.name} onClick={() => changeQuantity(item.id, -1)}><FiMinus /></button>
      <span aria-live="polite" aria-label={item.name + " quantity"}>{item.quantity}</span>
      <button aria-label={"Increase quantity of " + item.name} disabled={item.quantity >= 99} onClick={() => changeQuantity(item.id, 1)}><FiPlus /></button>
    </div>
  );
};

const MenuCard = ({ item }) => {
  const { cartItems, addToCart } = useCart();
  const inCart = cartItems.find(entry => entry.id === item.id);
  return (
    <article className="menu-card">
      <div className="menu-photo"><img src={item.image} alt={item.name} loading="lazy" /><DietIndicator diet={item.diet} /></div>
      <div className="menu-content">
        <div className="menu-title"><h3>{item.name}</h3><strong>₹{item.price}</strong></div>
        <p>{item.description}</p>
        <div className="menu-bottom">
          {inCart ? <><span className="in-basket">In your basket</span><QuantityControl item={inCart} /></> :
            <button onClick={() => addToCart(item)} className="add-button" aria-label={"Add " + item.name + " to cart"}><FiPlus /> Add to Cart</button>}
        </div>
      </div>
    </article>
  );
};
export default MenuCard;


