"use client";

import React, { useRef, useEffect } from "react";
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal,
    loyaltyPoints,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer on clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        isCartOpen &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node)
      ) {
        setIsCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isCartOpen, setIsCartOpen]);

  // Prevent background scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    // Smooth scroll to the checkout contact section
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50"
          />

          {/* Drawer container */}
          <motion.div
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-[#FCFBF7] shadow-2xl border-l border-[#FAF6EE] flex flex-col z-55"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#FAF6EE] flex items-center justify-between bg-white">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-5.5 h-5.5 text-saffron" />
                <span className="font-serif text-xl font-extrabold text-[#2C2520]">
                  Your Basket
                </span>
                <span className="bg-pastel-pink text-saffron-dark text-xs font-bold px-2 py-0.5 rounded-full">
                  {cart.length} {cart.length === 1 ? "item" : "items"}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-cream text-[#2C2520] transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 bg-pastel-pink rounded-full text-saffron">
                    <ShoppingBag className="w-12 h-12" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#2C2520]">
                      Your basket is empty
                    </h3>
                    <p className="text-sm text-[#5A4F46] max-w-xs mt-1">
                      Explore our authentic Bengali sweets and delicious fast foods to add treats here!
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-saffron hover:bg-saffron-dark text-white font-sans text-sm font-semibold px-6 py-2.5 rounded-full transition-colors shadow-sm"
                  >
                    Browse Sweets
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white p-4 rounded-2xl border border-[#FAF6EE] shadow-xs flex items-center space-x-4 relative group"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-cream shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-base font-bold text-[#2C2520] truncate">
                        {item.name}
                      </h4>
                      <p className="text-sm text-saffron-dark font-semibold mt-0.5">
                        ₹{item.price}{" "}
                        <span className="text-xs text-[#5A4F46] font-normal">
                          {item.type === "sweet" ? "per kg / portion" : "each"}
                        </span>
                      </p>
                      {item.details && (
                        <p className="text-xs text-[#9E8E81] italic mt-1 truncate max-w-[240px]">
                          {item.details}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#9E8E81] hover:text-rose-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center space-x-1 bg-cream rounded-full p-1 border border-[#FAF6EE]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-full hover:bg-white text-[#2C2520] transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold w-6 text-center text-[#2C2520]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-full hover:bg-white text-[#2C2520] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Summary Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#FAF6EE] bg-white space-y-4">
                {/* Loyalty Point Widget */}
                <div className="bg-pastel-pink/70 border border-[#FDF2F4] rounded-2xl p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">🪙</span>
                    <div>
                      <p className="text-xs font-bold text-[#2C2520] uppercase tracking-wider">
                        Loyalty Rewards
                      </p>
                      <p className="text-[11px] text-[#5A4F46]">
                        Earn points and redeem for future boxes
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-base font-bold text-saffron-dark">
                      +{loyaltyPoints}
                    </span>
                    <span className="text-[10px] text-[#5A4F46] block -mt-1">
                      points
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[#2C2520]">
                  <span className="text-sm font-medium text-[#5A4F46]">Subtotal</span>
                  <span className="font-serif text-2xl font-black">₹{cartTotal}</span>
                </div>

                <p className="text-xs text-[#5A4F46] text-center leading-relaxed">
                  Enter your address and name in the contact section next to finalize the order via WhatsApp.
                </p>

                <button
                  onClick={handleCheckoutClick}
                  className="w-full bg-saffron hover:bg-saffron-dark text-white font-sans font-bold py-3.5 px-6 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 shadow-md group"
                >
                  <span>Enter Details to Checkout</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
