import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { PRODUCTS } from "../constants";
import { formatPrice, cn } from "../lib/utils";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-6">Product not found</h1>
          <Link to="/catalog" className="text-brand-olive border-b border-brand-olive uppercase tracking-widest text-xs font-bold font-sans">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/catalog" className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold text-brand-black/40 hover:text-brand-olive transition-colors mb-12">
          <ArrowLeft size={14} />
          <span>Back to Catalog</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[4/5] rounded-3xl overflow-hidden bg-white shadow-sm"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Details */}
          <div className="flex flex-col justify-center">
             <div className="mb-10">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-black bg-brand-yellow px-4 py-1.5 rounded-full mb-4 inline-block shadow-sm">
                   {product.category}
                </span>
                <h1 className="text-5xl md:text-7xl font-display leading-tight mb-6 text-brand-green">{product.name}</h1>
                <p className="text-3xl font-display text-brand-red font-bold">{formatPrice(product.price)}</p>
             </div>

             <div className="space-y-8 mb-12">
                <p className="text-lg text-brand-black/60 font-medium leading-relaxed">
                  {product.description}
                </p>

                {product.features && (
                  <div className="flex flex-wrap gap-3">
                    {product.features.map((f, i) => (
                      <span key={f} className={cn(
                        "text-[10px] uppercase tracking-widest font-bold rounded-xl px-4 py-2 border shadow-sm",
                        i % 4 === 0 ? "bg-brand-red/10 text-brand-red border-brand-red/20" : 
                        i % 4 === 1 ? "bg-brand-blue/20 text-brand-blue border-brand-blue/30" : 
                        i % 4 === 2 ? "bg-brand-green/10 text-brand-green border-brand-green/20" :
                        "bg-brand-yellow text-brand-black border-brand-yellow/30"
                      )}>
                        {f}
                      </span>
                    ))}
                  </div>
                )}
             </div>

             <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center border-2 border-brand-green/20 rounded-2xl h-16 px-4 bg-white self-start sm:self-auto shadow-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-brand-green hover:scale-110 active:scale-90 transition-transform">
                    <Minus size={22} strokeWidth={3} />
                  </button>
                  <span className="w-12 text-center text-xl font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2 text-brand-green hover:scale-110 active:scale-90 transition-transform">
                    <Plus size={22} strokeWidth={3} />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={cn(
                    "flex-grow h-16 px-8 rounded-2xl flex items-center justify-center space-x-3 transition-all uppercase tracking-[0.2em] text-xs font-bold shadow-xl active:scale-95",
                    isAdded ? "bg-brand-green text-white shadow-brand-green/20" : "bg-brand-red text-white shadow-brand-red/20"
                  )}
                >
                  {isAdded ? (
                    <>
                      <Check size={20} strokeWidth={3} />
                      <span>Added to Basket!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={20} strokeWidth={3} />
                      <span>Get it Now!</span>
                    </>
                  )}
                </button>
             </div>

             <div className="mt-16 pt-10 border-t border-brand-olive/10 grid grid-cols-2 gap-8 text-[10px] uppercase tracking-widest font-bold opacity-40">
                <div className="space-y-4">
                   <p className="flex items-center space-x-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-brand-olive" />
                     <span>Free Shipping on €100+</span>
                   </p>
                   <p className="flex items-center space-x-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-brand-olive" />
                     <span>Eco-friendly Packaging</span>
                   </p>
                </div>
                <div className="space-y-4">
                   <p className="flex items-center space-x-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-brand-olive" />
                     <span>Arrives in 3-5 Days</span>
                   </p>
                   <p className="flex items-center space-x-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-brand-olive" />
                     <span>DOP Authenticity Guaranteed</span>
                   </p>
                </div>
             </div>

             {/* Reviews Section */}
             <div className="mt-20 pt-20 border-t border-brand-olive/10">
                <div className="flex justify-between items-end mb-12">
                   <div>
                      <h3 className="text-3xl font-serif mb-2">Customer Reflections</h3>
                      <p className="text-xs text-brand-black/40 italic">What others are saying about this delicacy.</p>
                   </div>
                   <div className="text-right">
                      <div className="flex items-center space-x-1 text-brand-olive mb-1">
                         {[...Array(5)].map((_, i) => (
                           <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                         ))}
                      </div>
                      <p className="text-[10px] uppercase font-bold tracking-widest opacity-40">Based on {product.reviews?.length || 0} reviews</p>
                   </div>
                </div>

                <div className="space-y-10">
                   {product.reviews && product.reviews.length > 0 ? (
                     product.reviews.map(review => (
                       <div key={review.id} className="pb-10 border-b border-brand-olive/5 flex flex-col md:flex-row md:space-x-10">
                          <div className="md:w-48 mb-4 md:mb-0">
                             <p className="font-serif text-lg text-brand-olive italic">{review.userName}</p>
                             <p className="text-[10px] uppercase font-bold opacity-30 mt-1">{review.date}</p>
                          </div>
                          <div className="flex-grow">
                             <div className="flex items-center space-x-1 text-brand-olive mb-3 opacity-60">
                                {[...Array(review.rating)].map((_, i) => (
                                  <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
                                ))}
                             </div>
                             <p className="text-brand-black/70 italic leading-relaxed">{review.comment}</p>
                          </div>
                       </div>
                     ))
                   ) : (
                     <p className="text-center py-10 text-brand-black/40 italic font-serif">Be the first to share your thoughts on this artisanal creation.</p>
                   )}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
