import React from "react";
import { useCart } from "../context/CartContext";
import { FaTrashAlt } from "react-icons/fa";

const CartItem = ({ item }) => {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const itemPrice = Number(item.price);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-700 py-4 gap-4">
      {/* Left - Item Info */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-xl border border-gray-600"
        />
        <div>
          <h4 className="text-white font-semibold text-lg">{item.name}</h4>
          <p className="text-sm text-gray-400">
            ₹ {itemPrice.toFixed(2)} × {item.quantity}
          </p>
        </div>
      </div>

      {/* Right - Controls */}
      <div className="flex items-center gap-3 text-white">
        <button
          onClick={() => decreaseQuantity(item.id)}
          aria-label="Decrease quantity"
          className="bg-gray-700 hover:bg-yellow-500 hover:text-[#0f172a] transition-all px-3 py-1 rounded text-lg font-bold"
        >
          −
        </button>

        <span className="w-6 text-center">{item.quantity}</span>

        <button
          onClick={() => increaseQuantity(item.id)}
          aria-label="Increase quantity"
          className="bg-gray-700 hover:bg-yellow-500 hover:text-[#0f172a] transition-all px-3 py-1 rounded text-lg font-bold"
        >
          +
        </button>

        <p className="text-yellow-400 font-semibold w-20 text-center">
          ₹ {(itemPrice * item.quantity).toFixed(2)}
        </p>

        <button
          onClick={() => removeFromCart(item.id)}
          aria-label="Remove from cart"
          className="text-red-500 hover:text-red-400 text-lg"
        >
          <FaTrashAlt />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
