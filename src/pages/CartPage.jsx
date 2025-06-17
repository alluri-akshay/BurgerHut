import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";
import { FaArrowLeft, FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const CartPage = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalPrice,
  } = useCart();

  const [showConfirm, setShowConfirm] = useState(false);

  const handleQuantityChange = (id, newQty) => {
    updateQuantity(id, newQty);
    toast.success("Quantity updated");
  };

  const handleRemoveItem = (id) => {
    removeFromCart(id);
    toast("Item removed", { icon: "🗑️" });
  };

  const handleClearCart = () => {
    clearCart();
    toast("Cart cleared", { icon: "❌" });
    setShowConfirm(false);
  };

  return (
    <section className="min-h-screen bg-[#0b1120] text-white px-4 pt-32 pb-20 md:px-10">
      <Toaster position="top-right" toastOptions={{ duration: 2000 }} />

      <div className="max-w-5xl mx-auto">
        {/* Home Button */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="mb-6"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-[#0f172a] px-5 py-2 rounded-full shadow-md font-semibold transition"
          >
            <FaArrowLeft />
            Home
          </Link>
        </motion.div>

        <h2 className="text-4xl font-bold text-yellow-400 mb-8 text-center">
          Your Cart
        </h2>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-20"
          >
            <p className="text-gray-300 text-xl mb-4">
              Your cart is currently empty.
            </p>
            <Link
              to="/"
              className="bg-yellow-400 hover:bg-yellow-300 text-[#0f172a] font-semibold px-6 py-2 rounded-md transition"
            >
              Go Back to Menu
            </Link>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
              }}
              className="space-y-6"
            >
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center justify-between bg-[#1e293b] rounded-2xl p-4 shadow-md border border-yellow-400/10"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-gray-700"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-yellow-400">
                        {item.name}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">
                        ₹{Number(item.price).toFixed(2)} × {item.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center mt-4 sm:mt-0 gap-4 flex-wrap justify-end sm:justify-start">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="p-2 bg-yellow-400 hover:bg-yellow-300 rounded-full text-[#0f172a] text-sm"
                      >
                        <FaMinus />
                      </button>
                      <span className="text-white font-semibold text-lg px-2">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="p-2 bg-yellow-400 hover:bg-yellow-300 rounded-full text-[#0f172a] text-sm"
                      >
                        <FaPlus />
                      </button>
                    </div>
                    <p className="text-green-400 font-bold min-w-[80px] text-center">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      aria-label="Remove item"
                      className="text-red-500 hover:text-red-400 text-lg"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Checkout Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 bg-[#1e293b] rounded-2xl p-6 shadow-lg border border-yellow-400/10"
            >
              <div className="flex justify-between items-center text-lg font-semibold text-gray-300">
                <span>Total:</span>
                <span className="text-green-400 text-2xl">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row justify-end mt-6 gap-4">
                <button
                  onClick={() => setShowConfirm(true)}
                  className="bg-red-500 hover:bg-red-400 text-white px-4 py-2 rounded-md transition"
                >
                  Clear Cart
                </button>
                <button className="bg-yellow-400 hover:bg-yellow-300 text-[#0f172a] px-6 py-2 rounded-md font-bold transition">
                  Proceed to Checkout
                </button>
              </div>
            </motion.div>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#1e293b] p-6 rounded-xl max-w-sm w-full text-center border border-yellow-400/20"
          >
            <h3 className="text-xl font-bold text-yellow-400 mb-4">
              Confirm Clear Cart
            </h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to remove all items from your cart?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleClearCart}
                className="bg-red-500 hover:bg-red-400 text-white px-4 py-2 rounded-md"
              >
                Yes, Clear
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-500 hover:bg-gray-400 text-white px-4 py-2 rounded-md"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default CartPage;
