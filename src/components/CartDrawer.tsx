import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice, cn } from "../lib/utils";
import { Link } from "react-router-dom";

export const CartDrawer = () => {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, subtotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-[70] shadow-2xl flex flex-col border-l border-brand-green/10"
          >
            <div className="flex justify-between items-center p-6 border-b border-brand-green/5">
              <h2 className="text-2xl font-display text-brand-green">My Basket</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-brand-black hover:text-brand-red transition-colors"
              >
                <X size={24} strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-gray-400 uppercase tracking-widest text-xs italic">Your selection is empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-12 h-12 bg-[#F2F1EB] rounded-lg shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-medium">{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-brand-black/30 hover:text-red-500 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 italic">Qty: {item.quantity}</p>
                      <p className="text-sm font-medium mt-1 uppercase tracking-tighter">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 bg-brand-yellow/10 border-t border-brand-yellow/30">
              <div className="flex justify-between text-sm mb-2 font-medium opacity-60">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm mb-6 font-medium opacity-60">
                <span>Delivery</span>
                <span className="italic">Calculated soon</span>
              </div>
              <div className="flex justify-between text-xl font-display font-bold text-brand-green mb-8">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-brand-red text-white py-4 rounded-2xl flex items-center justify-center space-x-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-red/20 group"
              >
                <span className="uppercase tracking-widest text-xs font-bold">Ready to munch!</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-center mt-4 text-[10px] text-gray-400 uppercase tracking-widest">
                Secure payment powered by Stripe
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
