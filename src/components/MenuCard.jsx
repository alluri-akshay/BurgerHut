import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const MenuCard = ({ item }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: item.id,
      name: item.name,
      image: item.image,
      price: Number(item.price),
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-[#1e293b] text-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-4 flex flex-col justify-between h-full w-full">
      <div className="overflow-hidden rounded-xl mb-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover rounded-xl transform transition-transform duration-300 hover:scale-105"
        />
      </div>

      <h3 className="text-lg sm:text-xl font-bold mb-1 text-yellow-400">
        {item.name}
      </h3>
      <p className="text-sm sm:text-base text-gray-300 mb-4">
        {item.description}
      </p>

      <div className="flex justify-between items-center mt-auto pt-2">
        <span className="text-base sm:text-lg font-bold text-yellow-400">
          ₹{item.price}
        </span>
        <button
          onClick={handleAddToCart}
          className={`px-4 py-1 rounded-md font-semibold transition-all duration-300 ${
            added
              ? "bg-green-500 text-white"
              : "bg-yellow-400 text-[#0f172a] hover:bg-yellow-300"
          }`}
        >
          {added ? "✓ Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
