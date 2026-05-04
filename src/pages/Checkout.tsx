import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, CreditCard, Truck, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/utils";

type Step = "shipping" | "payment" | "success";

export const Checkout = () => {
  const [step, setStep] = useState<Step>("shipping");
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = 5.00;
  const total = subtotal + shipping;

  const handleNext = () => {
    if (step === "shipping") setStep("payment");
    else if (step === "payment") {
      setStep("success");
      clearCart();
    }
  };

  if (cart.length === 0 && step !== "success") {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-6">Your bag is empty</h1>
          <Link to="/catalog" className="bg-brand-olive text-white px-8 py-4 rounded-full uppercase tracking-widest text-xs font-bold font-sans">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-40 pb-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {step !== "success" && (
           <div className="flex justify-center mb-20">
              <div className="flex items-center space-x-4">
                 <div className={`p-3 rounded-full ${step === 'shipping' ? 'bg-brand-olive text-white' : 'bg-brand-olive/10 text-brand-olive'}`}>
                    <Truck size={20} />
                 </div>
                 <div className={`w-12 h-[1px] ${step === 'payment' ? 'bg-brand-olive' : 'bg-brand-olive/20'}`} />
                 <div className={`p-3 rounded-full ${step === 'payment' ? 'bg-brand-olive text-white' : 'bg-brand-olive/10 text-brand-black/20'}`}>
                    <CreditCard size={20} />
                 </div>
              </div>
           </div>
        )}

        <AnimatePresence mode="wait">
          {step === "shipping" && (
            <motion.div
              key="shipping"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16"
            >
              <div className="space-y-8">
                 <h2 className="text-3xl font-serif mb-8">Shipping Coordinates</h2>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">First Name</label>
                       <input type="text" className="w-full bg-white border-none h-14 rounded-3xl px-6 focus:ring-2 focus:ring-brand-olive/20 text-sm" placeholder="Giulia" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">Last Name</label>
                       <input type="text" className="w-full bg-white border-none h-14 rounded-3xl px-6 focus:ring-2 focus:ring-brand-olive/20 text-sm" placeholder="Rossi" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">Address</label>
                    <input type="text" className="w-full bg-white border-none h-14 rounded-3xl px-6 focus:ring-2 focus:ring-brand-olive/20 text-sm" placeholder="Via del Corso 123" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">City</label>
                       <input type="text" className="w-full bg-white border-none h-14 rounded-3xl px-6 focus:ring-2 focus:ring-brand-olive/20 text-sm" placeholder="Roma" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">Postal Code</label>
                       <input type="text" className="w-full bg-white border-none h-14 rounded-3xl px-6 focus:ring-2 focus:ring-brand-olive/20 text-sm" placeholder="00187" />
                    </div>
                 </div>
                 <button 
                  onClick={handleNext}
                  className="w-full bg-brand-olive text-white h-16 rounded-full flex items-center justify-center space-x-3 hover:bg-brand-olive-light shadow-xl group uppercase tracking-[0.2em] text-xs font-bold"
                 >
                    <span>Continue to Payment</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>

              {/* Order Summary */}
              <div className="bg-brand-olive/[0.03] p-10 rounded-[40px] h-fit">
                 <h3 className="text-xl font-serif mb-8 italic">Order Details</h3>
                 <div className="space-y-6 mb-8 max-h-60 overflow-y-auto pr-4 scrollbar-hide">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                         <span className="text-brand-black/60">{item.name} <span className="text-[10px] italic">x{item.quantity}</span></span>
                         <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                 </div>
                 <div className="border-t border-brand-olive/10 pt-6 space-y-4">
                    <div className="flex justify-between text-sm">
                       <span className="text-brand-black/40 uppercase tracking-widest text-[10px] font-bold">Subtotal</span>
                       <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                       <span className="text-brand-black/40 uppercase tracking-widest text-[10px] font-bold">Shipping</span>
                       <span>{formatPrice(shipping)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-serif pt-4 border-t border-brand-olive/5">
                       <span>Total</span>
                       <span>{formatPrice(total)}</span>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {step === "payment" && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto"
            >
               <div className="bg-white p-12 rounded-[40px] shadow-sm border border-brand-olive/5">
                  <h2 className="text-3xl font-serif mb-10 text-center">Secure Payment</h2>
                  
                  {/* Stripe Simulator UI */}
                  <div className="space-y-6">
                     <div className="p-6 bg-brand-olive/[0.03] rounded-3xl border border-brand-olive/10">
                        <p className="text-[10px] uppercase tracking-widest font-bold text-brand-olive mb-4 flex items-center space-x-2">
                           <ShieldCheck size={14} />
                           <span>Encrypted by Stripe</span>
                        </p>
                        <div className="space-y-4">
                           <div className="space-y-2">
                              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Card Number</label>
                              <div className="flex items-center space-x-4 h-14 bg-white rounded-2xl px-6 border border-brand-olive/10">
                                 <CreditCard size={18} className="text-brand-black/30" />
                                 <input type="text" className="flex-grow bg-transparent border-none focus:ring-0 text-sm" placeholder="•••• •••• •••• ••••" />
                                 <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-50" />
                              </div>
                           </div>
                           <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                 <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Expiry</label>
                                 <input type="text" className="h-14 w-full bg-white rounded-2xl px-6 border border-brand-olive/10 text-sm focus:ring-2 focus:ring-brand-olive/20" placeholder="MM/YY" />
                              </div>
                              <div className="space-y-2">
                                 <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">CVC</label>
                                 <input type="text" className="h-14 w-full bg-white rounded-2xl px-6 border border-brand-olive/10 text-sm focus:ring-2 focus:ring-brand-olive/20" placeholder="•••" />
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="flex flex-col space-y-4">
                        <button 
                           onClick={handleNext}
                           className="w-full bg-brand-olive text-white h-16 rounded-full flex items-center justify-center space-x-3 hover:bg-brand-olive-light shadow-xl uppercase tracking-[0.2em] text-xs font-bold"
                        >
                           <span>Authorize Payment {formatPrice(total)}</span>
                        </button>
                        <button 
                           onClick={() => setStep('shipping')}
                           className="flex items-center justify-center space-x-2 py-4 text-brand-black/40 hover:text-brand-black transition-colors uppercase tracking-widest text-[10px] font-bold"
                        >
                           <ArrowLeft size={14} />
                           <span>Back to Shipping</span>
                        </button>
                     </div>
                  </div>
               </div>
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto text-center space-y-8"
            >
               <div className="inline-flex items-center justify-center w-24 h-24 bg-brand-olive rounded-full text-brand-cream shadow-xl shadow-brand-olive/20">
                  <CheckCircle size={48} />
               </div>
               <h2 className="text-5xl font-serif">Grazie Mille!</h2>
               <p className="text-brand-black/60 italic leading-relaxed">
                  Your order has been received and is being prepared with artisanal care. You will receive a confirmation email shortly.
               </p>
               <div className="bg-brand-olive/5 p-8 rounded-3xl text-left border border-brand-olive/10">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 opacity-40">Order Reference</h4>
                  <p className="font-serif text-lg">#BB-2024-91823</p>
               </div>
               <button 
                  onClick={() => navigate('/')}
                  className="inline-flex items-center space-x-2 border-b border-brand-black pb-1 hover:text-brand-olive hover:border-brand-olive transition-colors uppercase tracking-[0.2em] text-[10px] font-bold"
               >
                  <span>Return to Home</span>
               </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
